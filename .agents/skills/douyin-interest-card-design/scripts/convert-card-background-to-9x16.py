#!/usr/bin/env python3
"""Convert a horizontal 16:9 source image to 9:16 CardBackgroundUrl.

Pipeline:
  1. 源图归一化为 16:9 hero（1440×810）：标准 16:9 等比缩宽；非 16:9 cover 居中裁切
  2. hero 贴顶补成 9:16；余下 MainColor 填充 + 羽化 + 汽水渐变覆盖层
     MainColor 自动兜底：HSL L% > 30 时压至 30，避免填充区过亮/荧光
  3. 最终画面顶部叠 108px 高的黑色线性遮罩，透明度自上而下 25% → 0%

Gradient overlay（汽水算色；**映射到贴顶图以下区间**，与独立的顶部黑色遮罩无关）:
  start  baseColor × 0%
  → 12%  baseColor × 0%
  → 24%  baseColor × 75%
  → 36%  baseColor × 100%
  → end   baseColor × 100%
  （上述百分比为有效区间内的相对位置，非全画布绝对 Y%）

Usage:
  pip install Pillow

  # 所有输入/输出须在 /workspace/tmp/images 下；文件名语义化（Step 4 用 transfer_file 上传）
  mkdir -p /workspace/tmp/images
  python3 convert-card-background-to-9x16.py \
    /workspace/tmp/images/fishing-spot-hero-16x9.png \
    /workspace/tmp/images/fishing-spot.png '#051328'

  # 或传完整算色 JSON（--color-json）：
  python3 convert-card-background-to-9x16.py \
    /workspace/tmp/images/fishing-spot-hero-16x9.png \
    /workspace/tmp/images/fishing-spot.png \
    --color-json /workspace/tmp/images/fishing-spot-color.json

  # PrimaryColor：Step 4 与 CardBackgroundUrl 一并写入 feed-card.json，取本脚本输出的 baseColor.hex
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    print("Missing Pillow. Run: pip install Pillow", file=sys.stderr)
    sys.exit(1)

OUT_W, OUT_H = 1440, 2560
HERO_W, HERO_H = OUT_W, int(OUT_W * 9 / 16)  # 16:9 hero 1440×810
TOP_RATIO = HERO_H / OUT_H
ASPECT_16_9 = 16 / 9
ASPECT_TOLERANCE = 0.02  # |w/h − 16/9| ≤ 2% 视为标准 16:9，仅等比缩放

# 汽水算色 canonical stops（在「贴顶图以下 → 画布底」区间内映射）
GRADIENT_STOPS: list[tuple[float, float]] = [
    (0.00, 0.00),
    (0.12, 0.00),
    (0.24, 0.75),
    (0.36, 1.00),
    (1.00, 1.00),
]
OVERLAY_CANONICAL_START = 0.12  # 汽水曲线起点（对应 12% stop）
FEATHER_RATIO = 0.18  # 贴顶图下缘向上 18% 画布高：底图羽化区
FEATHER_OVERLAY_MAX = 0.28  # 羽化区内覆盖层上限，与下缘后汽水曲线平滑衔接

HEX_RE = re.compile(r"^#?([0-9a-fA-F]{6})$")
MAX_MAIN_COLOR_LIGHTNESS = 30.0  # HSL L% 上限；过亮 MainColor 易在填充/渐变区显荧光
TOP_SCRIM_HEIGHT = 108
TOP_SCRIM_START_OPACITY = 0.25


def parse_color(s: str) -> tuple[int, int, int]:
    s = s.strip()
    m = HEX_RE.match(s)
    if m:
        h = m.group(1)
        return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))
    parts = [int(x.strip()) for x in s.split(",")]
    if len(parts) != 3:
        raise ValueError("color must be #RRGGBB or R,G,B")
    return tuple(max(0, min(255, c)) for c in parts)  # type: ignore[return-value]


def rgb_to_hsl(r: int, g: int, b: int) -> tuple[float, float, float]:
    """RGB 0-255 → HSL (H 0-360, S/L 0-100)."""
    rf, gf, bf = r / 255.0, g / 255.0, b / 255.0
    mx, mn = max(rf, gf, bf), min(rf, gf, bf)
    lightness = (mx + mn) / 2.0
    if mx == mn:
        return 0.0, 0.0, lightness * 100.0
    delta = mx - mn
    saturation = delta / (2.0 - mx - mn) if lightness > 0.5 else delta / (mx + mn)
    if mx == rf:
        hue = (gf - bf) / delta + (6.0 if gf < bf else 0.0)
    elif mx == gf:
        hue = (bf - rf) / delta + 2.0
    else:
        hue = (rf - gf) / delta + 4.0
    return (hue / 6.0) * 360.0, saturation * 100.0, lightness * 100.0


def _hue_to_rgb_channel(p: float, q: float, t: float) -> float:
    if t < 0.0:
        t += 1.0
    if t > 1.0:
        t -= 1.0
    if t < 1.0 / 6.0:
        return p + (q - p) * 6.0 * t
    if t < 1.0 / 2.0:
        return q
    if t < 2.0 / 3.0:
        return p + (q - p) * (2.0 / 3.0 - t) * 6.0
    return p


def hsl_to_rgb(h: float, s: float, l: float) -> tuple[int, int, int]:
    """HSL (H 0-360, S/L 0-100) → RGB 0-255."""
    h = h % 360.0
    s, l = max(0.0, min(100.0, s)) / 100.0, max(0.0, min(100.0, l)) / 100.0
    if s == 0.0:
        v = int(round(l * 255.0))
        return v, v, v
    q = l * (1.0 + s) if l < 0.5 else l + s - l * s
    p = 2.0 * l - q
    h_norm = h / 360.0
    return (
        int(round(_hue_to_rgb_channel(p, q, h_norm + 1.0 / 3.0) * 255.0)),
        int(round(_hue_to_rgb_channel(p, q, h_norm) * 255.0)),
        int(round(_hue_to_rgb_channel(p, q, h_norm - 1.0 / 3.0) * 255.0)),
    )


def clamp_main_color_lightness(
    rgb: tuple[int, int, int],
    *,
    max_lightness: float = MAX_MAIN_COLOR_LIGHTNESS,
) -> tuple[tuple[int, int, int], dict | None]:
    """MainColor 兜底：HSL L% 超过上限时压至上限，避免填充区过亮/荧光."""
    h, s, lightness = rgb_to_hsl(*rgb)
    if lightness <= max_lightness:
        return rgb, None
    clamped = hsl_to_rgb(h, s, max_lightness)
    return clamped, {
        "maxLightness": max_lightness,
        "originalLightness": round(lightness, 2),
        "appliedLightness": max_lightness,
        "originalHex": f"#{rgb[0]:02x}{rgb[1]:02x}{rgb[2]:02x}",
        "clamped": True,
    }


def _color_from_mapping(obj: dict) -> tuple[int, int, int] | None:
    for key in ("MainColor", "mainColor", "baseColor", "primaryColor", "PrimaryColor", "color"):
        if key not in obj:
            continue
        val = obj[key]
        if isinstance(val, str):
            return parse_color(val)
        if isinstance(val, dict):
            if "hex" in val:
                return parse_color(str(val["hex"]))
            if all(k in val for k in ("r", "g", "b")):
                return (int(val["r"]), int(val["g"]), int(val["b"]))
            if all(k in val for k in ("R", "G", "B")):
                return (int(val["R"]), int(val["G"]), int(val["B"]))
    return None


def unwrap_tool_response(data: object) -> dict:
    """Unwrap get_image_main_color payloads, including parts[].text nested JSON."""
    if isinstance(data, str):
        try:
            data = json.loads(data)
        except json.JSONDecodeError:
            raise ValueError("get_image_main_color string payload is not JSON") from None

    if isinstance(data, list) and data:
        return unwrap_tool_response(data[0])

    if not isinstance(data, dict):
        raise ValueError("get_image_main_color result must be a JSON object")

    if "parts" in data and isinstance(data["parts"], list):
        for part in data["parts"]:
            if not isinstance(part, dict) or part.get("type") != "text":
                continue
            text = part.get("text")
            if isinstance(text, str):
                try:
                    inner = json.loads(text)
                except json.JSONDecodeError:
                    continue
                if isinstance(inner, dict):
                    return inner

    for wrap in ("data", "result", "output"):
        if wrap in data and isinstance(data[wrap], dict):
            return data[wrap]

    return data


def parse_tool_colors(data: object) -> dict:
    """Parse get_image_main_color → baseColor (MainColor) + optional StyleColor."""
    payload = unwrap_tool_response(data)

    base_resp = payload.get("BaseResp")
    if isinstance(base_resp, dict) and base_resp.get("StatusCode", 0) != 0:
        msg = base_resp.get("StatusMessage") or "unknown error"
        raise ValueError(f"get_image_main_color failed: StatusCode={base_resp.get('StatusCode')} {msg}")

    rgb = _color_from_mapping(payload)
    if not rgb:
        raise ValueError(
            "cannot parse MainColor from get_image_main_color; "
            "expected MainColor as #RRGGBB in parts[].text or top-level JSON"
        )

    style = payload.get("StyleColor") or payload.get("styleColor")
    lightness = payload.get("MainLightness") or payload.get("mainLightness")

    return {
        "baseColor": {
            "r": rgb[0],
            "g": rgb[1],
            "b": rgb[2],
            "hex": f"#{rgb[0]:02x}{rgb[1]:02x}{rgb[2]:02x}",
            "from": "get_image_main_color.MainColor",
        },
        "styleColor": str(style) if style else None,
        "mainLightness": str(lightness) if lightness is not None else None,
    }


def parse_main_color_from_tool(data: object) -> tuple[int, int, int]:
    """Parse MainColor RGB from get_image_main_color tool JSON."""
    colors = parse_tool_colors(data)
    bc = colors["baseColor"]
    return (bc["r"], bc["g"], bc["b"])


def load_tool_colors(
    *,
    color_json: str | None,
    main_color: str | None,
    style_color: str | None = None,
    main_lightness: str | None = None,
) -> dict:
    if color_json:
        raw = json.loads(Path(color_json).read_text(encoding="utf-8"))
        return apply_main_color_safeguard(parse_tool_colors(raw))
    if main_color:
        rgb = parse_color(main_color)
        return apply_main_color_safeguard(
            {
                "baseColor": {
                    "r": rgb[0],
                    "g": rgb[1],
                    "b": rgb[2],
                    "hex": f"#{rgb[0]:02x}{rgb[1]:02x}{rgb[2]:02x}",
                    "from": "get_image_main_color.MainColor",
                },
                "styleColor": style_color,
                "mainLightness": str(main_lightness) if main_lightness is not None else None,
            }
        )
    raise SystemExit(
        "MainColor required: call get_image_main_color, then pass --main-color '#RRGGBB' "
        "(or --color-json for full tool response)"
    )


def apply_main_color_safeguard(tool_colors: dict) -> dict:
    """对 baseColor 应用 L% 上限兜底，并在 meta 中保留原始色."""
    bc = tool_colors["baseColor"]
    rgb = (bc["r"], bc["g"], bc["b"])
    clamped_rgb, safeguard = clamp_main_color_lightness(rgb)
    if safeguard is None:
        tool_colors["colorSafeguard"] = {
            "maxLightness": MAX_MAIN_COLOR_LIGHTNESS,
            "originalLightness": round(rgb_to_hsl(*rgb)[2], 2),
            "appliedLightness": round(rgb_to_hsl(*rgb)[2], 2),
            "clamped": False,
        }
        return tool_colors

    tool_colors["baseColorOriginal"] = dict(bc)
    tool_colors["baseColor"] = {
        "r": clamped_rgb[0],
        "g": clamped_rgb[1],
        "b": clamped_rgb[2],
        "hex": f"#{clamped_rgb[0]:02x}{clamped_rgb[1]:02x}{clamped_rgb[2]:02x}",
        "from": bc.get("from", "get_image_main_color.MainColor"),
    }
    tool_colors["colorSafeguard"] = safeguard
    return tool_colors


def opacity_at_canonical(t: float) -> float:
    """Lookup opacity on canonical 汽水 stop curve (t in [0, 1])."""
    t = max(0.0, min(1.0, t))
    for i in range(len(GRADIENT_STOPS) - 1):
        t0, o0 = GRADIENT_STOPS[i]
        t1, o1 = GRADIENT_STOPS[i + 1]
        if t0 <= t <= t1:
            if t1 == t0:
                return o1
            f = (t - t0) / (t1 - t0)
            return o0 + f * (o1 - o0)
    return GRADIENT_STOPS[-1][1]


def smoothstep(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return t * t * (3.0 - 2.0 * t)


def gradient_zone_start(hero_end: float) -> float:
    """覆盖层与底图羽化的起始 Y%（贴顶图下缘之前，消除硬切线）."""
    return max(0.0, hero_end - FEATHER_RATIO)


def canvas_to_canonical(canvas_t: float, zone_start: float) -> float:
    """Map canvas Y% to canonical 汽水 position."""
    if canvas_t <= zone_start:
        return OVERLAY_CANONICAL_START
    span = max(1.0 - zone_start, 1e-6)
    return OVERLAY_CANONICAL_START + (canvas_t - zone_start) / span * (1.0 - OVERLAY_CANONICAL_START)


def opacity_at_canvas(canvas_t: float, zone_start: float, hero_end: float) -> float:
    if canvas_t <= zone_start:
        return 0.0
    if canvas_t <= hero_end:
        t = smoothstep((canvas_t - zone_start) / max(hero_end - zone_start, 1e-6))
        return t * FEATHER_OVERLAY_MAX
    canonical = canvas_to_canonical(canvas_t, hero_end)
    full = opacity_at_canonical(canonical)
    return FEATHER_OVERLAY_MAX + full * (1.0 - FEATHER_OVERLAY_MAX)


def canonical_to_canvas(canonical_t: float, zone_start: float) -> float:
    """Inverse map: canonical stop position → canvas Y%."""
    if canonical_t <= OVERLAY_CANONICAL_START:
        return zone_start
    span = max(1.0 - OVERLAY_CANONICAL_START, 1e-6)
    return zone_start + (canonical_t - OVERLAY_CANONICAL_START) / span * (1.0 - zone_start)


def feather_image_bottom(
    canvas: Image.Image,
    base_color: tuple[int, int, int],
    zone_start: float,
    hero_end: float,
) -> None:
    """贴顶图下缘：像素向 baseColor 羽化，与下方纯色底衔接."""
    y0 = int(zone_start * OUT_H)
    y1 = int(hero_end * OUT_H)
    if y1 <= y0:
        return
    br, bg, bb = base_color
    px = canvas.load()
    span = max(y1 - y0, 1)
    for y in range(y0, min(y1, OUT_H)):
        t = smoothstep((y - y0) / span)
        for x in range(OUT_W):
            r0, g0, b0 = px[x, y]
            px[x, y] = (
                int(r0 + (br - r0) * t),
                int(g0 + (bg - g0) * t),
                int(b0 + (bb - b0) * t),
            )


def resize_to_width(img: Image.Image, target_w: int) -> Image.Image:
    sw, sh = img.size
    target_h = max(1, round(sh * target_w / sw))
    return img.resize((target_w, target_h), Image.LANCZOS)


def normalize_hero_16x9(img: Image.Image) -> tuple[Image.Image, dict]:
    """Normalize any aspect to 1440×810 hero for paste."""
    sw, sh = img.size
    src_aspect = sw / sh
    is_standard_169 = abs(src_aspect - ASPECT_16_9) <= ASPECT_TOLERANCE

    if is_standard_169:
        hero = resize_to_width(img, HERO_W)
        if hero.height != HERO_H:
            hero = hero.resize((HERO_W, HERO_H), Image.LANCZOS)
        mode = "scale"
    else:
        scale = max(HERO_W / sw, HERO_H / sh)
        nw, nh = max(1, int(sw * scale)), max(1, int(sh * scale))
        scaled = img.resize((nw, nh), Image.LANCZOS)
        left = (nw - HERO_W) // 2
        top = (nh - HERO_H) // 2
        hero = scaled.crop((left, top, left + HERO_W, top + HERO_H))
        mode = "cover-crop"

    info = {
        "sourceAspect": round(src_aspect, 4),
        "isStandard16x9": is_standard_169,
        "normalizeMode": mode,
        "heroWidth": hero.width,
        "heroHeight": hero.height,
    }
    return hero, info


def build_canvas_stops(zone_start: float, hero_end: float) -> list[dict[str, str]]:
    """Effective opacity on canvas for canonical stop positions."""
    items: list[dict[str, str]] = []
    for p, _o in GRADIENT_STOPS:
        if p <= OVERLAY_CANONICAL_START:
            pos = zone_start if p <= 0 else zone_start
            op = 0.0 if p <= OVERLAY_CANONICAL_START else FEATHER_OVERLAY_MAX
            items.append({"position": f"{int(round(pos * 100))}%", "opacity": f"{int(op * 100)}%"})
            continue
        canvas_p = canonical_to_canvas(p, hero_end)
        op = opacity_at_canvas(canvas_p, zone_start, hero_end)
        items.append({"position": f"{int(round(canvas_p * 100))}%", "opacity": f"{int(round(op * 100))}%"})
    return items


def build_gradient_overlay(
    width: int,
    height: int,
    base_color: tuple[int, int, int],
    zone_start: float,
    hero_end: float,
) -> Image.Image:
    """Full-canvas overlay; feather zone + 汽水 curve after hero end."""
    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    px = overlay.load()
    br, bg, bb = base_color
    for y in range(height):
        canvas_t = y / max(height - 1, 1)
        alpha = int(opacity_at_canvas(canvas_t, zone_start, hero_end) * 255)
        if alpha == 0:
            continue
        row = (br, bg, bb, alpha)
        for x in range(width):
            px[x, y] = row
    return overlay


def apply_top_scrim(canvas: Image.Image) -> int:
    """在最终画面顶部叠 108px 高的黑色渐变。"""
    height = min(canvas.height, TOP_SCRIM_HEIGHT)
    alpha_strip = Image.new("L", (1, height))
    alpha_strip.putdata(
        [
            round(255 * TOP_SCRIM_START_OPACITY * (1 - y / max(height - 1, 1)))
            for y in range(height)
        ]
    )
    mask = alpha_strip.resize((canvas.width, height))
    canvas.paste((0, 0, 0, 255), (0, 0, canvas.width, height), mask)
    return height


def meta_path_for(output: str) -> Path:
    p = Path(output)
    return p.with_name(f"{p.stem}-meta.json")


def convert(
    src_path: str,
    dst_path: str,
    *,
    tool_colors: dict,
) -> dict:
    bc = tool_colors["baseColor"]
    base_color = (bc["r"], bc["g"], bc["b"])
    src = Image.open(src_path).convert("RGB")
    sw, sh = src.size

    # Step 1: 归一化 16:9 hero → 贴顶补成 9:16；下方 MainColor 填充
    hero, hero_info = normalize_hero_16x9(src)
    hero_end = hero.height / OUT_H
    zone_start = gradient_zone_start(hero_end)
    canvas = Image.new("RGB", (OUT_W, OUT_H), base_color)
    canvas.paste(hero, (0, 0))
    feather_image_bottom(canvas, base_color, zone_start, hero_end)

    # Step 2: 全画布覆盖层；汽水 stops 自 zone_start 映射至底（与羽化区重叠，形成连续渐变）
    overlay = build_gradient_overlay(OUT_W, OUT_H, base_color, zone_start, hero_end)
    canvas_rgba = canvas.convert("RGBA")
    canvas_rgba.paste(overlay, (0, 0), overlay)

    # Step 3: 独立的顶部 108px 黑色渐变。
    top_scrim_height = apply_top_scrim(canvas_rgba)
    canvas_rgba.convert("RGB").save(dst_path)

    meta = {
        "source": {"path": src_path, "width": sw, "height": sh, **hero_info},
        "output": {"path": dst_path, "width": OUT_W, "height": OUT_H, "ratio": "9:16"},
        "baseColor": tool_colors["baseColor"],
        "baseColorOriginal": tool_colors.get("baseColorOriginal"),
        "colorSafeguard": tool_colors.get("colorSafeguard"),
        "styleColor": tool_colors.get("styleColor"),
        "mainLightness": tool_colors.get("mainLightness"),
        "layout": {
            "topHeroRatio": TOP_RATIO,
            "bottomGradientRatio": 1 - TOP_RATIO,
            "imageWidth": hero.width,
            "imageHeight": hero.height,
            "heroEndRatio": round(hero_end, 4),
            "gradientZoneStart": round(zone_start, 4),
            "featherRatio": FEATHER_RATIO,
            "gradientOverlayY": 0,
            "gradientOverlayHeight": OUT_H,
            "gradientScope": "full-canvas",
            "gradientRemap": "canonical 汽水 stops → canvas [gradientZoneStart, 100%] + bottom feather",
        },
        "gradient": {
            "type": "linear",
            "direction": "Y 0% → 100%",
            "canonicalStops": [
                {"position": f"{int(p * 100)}%", "opacity": f"{int(o * 100)}%"}
                for p, o in GRADIENT_STOPS
            ],
            "canvasStops": build_canvas_stops(zone_start, hero_end),
        },
        "topScrim": {
            "color": "#000000",
            "direction": "top-to-bottom",
            "outputHeight": top_scrim_height,
            "startOpacity": "25%",
            "endOpacity": "0%",
        },
    }
    return meta


def main() -> None:
    parser = argparse.ArgumentParser(description="Convert hero image to 9:16 CardBackgroundUrl")
    parser.add_argument("input", help="Step 1 hero 图（任意比例；脚本内归一化为 16:9）")
    parser.add_argument("output", nargs="?", default="background.png")
    parser.add_argument(
        "main_color_pos",
        nargs="?",
        metavar="HEX",
        help="get_image_main_color.MainColor，如 #051328",
    )
    color = parser.add_mutually_exclusive_group(required=False)
    color.add_argument(
        "--main-color",
        "--MainColor",
        dest="main_color",
        metavar="HEX",
        help="MainColor（与第三 positional 二选一）",
    )
    color.add_argument(
        "--color-json",
        help="完整 get_image_main_color JSON 文件",
    )
    parser.add_argument(
        "--meta",
        nargs="?",
        const="",
        default=None,
        help="写入 meta JSON；省略路径时默认为 <output>-meta.json",
    )
    parser.add_argument(
        "--no-meta",
        action="store_true",
        help="不写入 meta 文件（仍 stdout 打印）",
    )
    args = parser.parse_args()

    main_color = args.main_color or args.main_color_pos
    if not main_color and not args.color_json:
        parser.error("需要 MainColor：第三 positional、--main-color 或 --color-json")

    tool_colors = load_tool_colors(
        color_json=args.color_json,
        main_color=main_color,
        style_color=None,
        main_lightness=None,
    )
    meta = convert(args.input, args.output, tool_colors=tool_colors)
    meta_text = json.dumps(meta, ensure_ascii=False, indent=2)
    print(meta_text)
    if not args.no_meta:
        meta_path = Path(args.meta) if args.meta else meta_path_for(args.output)
        meta_path.write_text(meta_text, encoding="utf-8")


if __name__ == "__main__":
    main()
