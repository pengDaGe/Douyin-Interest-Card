# Shared Generation Constraints

Read these constraints when generating or adapting a Lynx-rendered Douyin miniapp page. Consumer workflows own design intake, build commands, execution tools, and delivery policy.

## Page scrolling

The root page scroll container must be `scroll-view` with `height: 100%`. Do not assume document-level scrolling. Horizontal tracks use one direct Flex-row child with explicit track width; see `css_diff.md`.

## Text wrapping

Raw miniapp text inside `view` or `label` does not require a `text` wrapper for Lynx compatibility. Do not report it as a compatibility defect by itself.

## Layout output

Generate Flexbox or Grid. Do not generate `display: linear`, `linear-*`, `display: relative`, or `relative-*`. Recognize these values in legacy input and map touched layout to the Web-baseline primitives using `css_support/layout.md` and `css_diff.md`.

### Absolute positioning and content sizing

When adding an element with `position: absolute` or changing its content, offsets or containing block, check how much space remains for text, icons and controls. Preserve layouts that already fit, including those sized by opposing insets.

If space is insufficient, keep the reference point fixed. Give the painted box enough width for bounded content, or move variable content into a larger shared container. Do not rely on `white-space: nowrap` or `flex-shrink: 0` to size the box. See [Lynx sizing behavior](css_support/layout.md#absolute-positioning-and-content-sizing).

#### Bounded content

For a short status or count, size the box that paints the border. Its border-box width must cover the widest supported content, gaps, horizontal padding and both borders. The example reserves 58rpx for text and 34rpx for one line inside a 96rpx by 52rpx border box. Account for vertical padding and borders as well as the actual font and values.

```html
<view class="indicator">
  <view class="status"><text class="status-text">{{status}}</text></view>
</view>
```

```css
.indicator { position: relative; width: 28rpx; height: 28rpx; }
.status { position: absolute; top: -12rpx; left: 34rpx; box-sizing: border-box;
  width: 96rpx; height: 52rpx; padding: 6rpx 16rpx; border: 3rpx solid #d63031; }
.status-text { font-size: 26rpx; line-height: 34rpx; white-space: nowrap; }
```

If the right side lacks space, a left-facing box uses `left = -(gap + outer width)` relative to the indicator. Check ancestor clipping. If neither side fits, move the content above or below the reference point.

#### Variable content

Use a sized common parent for the reference point and panel. For a panel centered below a point at local coordinate `x`, use the same units for the usable width `W`, preferred outer width `P` and offsets. Once the container has positive width, set `w = min(P, W)` and `left = clamp(x - w / 2, 0, W - w)`. Recompute when the point or container changes.

```html
<view class="track">
  <view class="cursor" style="left: {{cursorLeft}}px"></view>
  <view class="details" style="left: {{left}}px; width: {{w}}px">
    <text class="details-text">{{description}}</text>
  </view>
</view>
```

```css
.track { position: relative; width: 100%; height: 100%; }
.cursor { position: absolute; top: 0; width: 12px; height: 12px; background-color: #2563eb; }
.details { position: absolute; top: 16px; box-sizing: border-box; padding: 8px; }
.details-text { white-space: normal; }
```

Here the track fills a parent with definite dimensions and `cursorLeft` is `x - 6px` for a 12px cursor. Reserve room for wrapped lines. If height must grow with the content, place the panel in a normal-flow row.

#### Verification

Check the shortest and longest content at both edges and in the middle. Verify the full text and icons fit inside the painted box, the box stays in the usable area and the reference point does not move. Record the renderer used. A WebView preview alone cannot confirm the Lynx result.

## Business contracts

Preserve existing field names, event contracts, dataset keys, and state transitions. A rendering adaptation is not authority to change business behavior or data sources. Never retain unsupported constructs silently: implement a semantics-preserving alternative or report the limitation to the consumer workflow.

Preserve the target's content roles as well as its layout. A requested product image remains an `image` with the project image source or a declared source binding; a colored `view` or text label cannot replace it without authorization. When an asset is missing, keep the image slot and report the missing asset without claiming visual verification.

## Version-dependent capabilities

Distinguish unavailable capabilities from those supported since a documented SDK version. Preserve an equivalent supported implementation where possible; when it cannot preserve the requirement, use the documented newer capability and follow the consuming project's policy for optional app-level activation settings described in `framework_diff.md`. Check component-level exceptions in `component_diff.md`; a version increase cannot enable a currently unsupported property. Consumer policy owns low-version coverage and product gates.

## Evidence and execution

Use `verification-evidence.md` for evidence boundaries and `interaction_failure_diagnosis.md` for causal diagnosis. The consuming workflow selects its executor, design input, fallback policy, and approval boundary. This resource does not require a particular IDE, browser, device tool, or preview command.
