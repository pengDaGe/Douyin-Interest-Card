export type ArrowDir = 0 | 1 | 2 | 3;

export type ArrowItem = {
  id: string;
  r: number;
  c: number;
  dir: ArrowDir;
};

export type LevelDef = {
  level: number;
  size: number;
  arrows: ArrowItem[];
};

const STEP: Array<[number, number]> = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
];

export function canExit(arrows: ArrowItem[], size: number, arrow: ArrowItem): boolean {
  const occupied = new Set(arrows.map((item) => `${item.r},${item.c}`));
  const [dr, dc] = STEP[arrow.dir];
  let r = arrow.r + dr;
  let c = arrow.c + dc;
  while (r >= 0 && r < size && c >= 0 && c < size) {
    if (occupied.has(`${r},${c}`)) {
      return false;
    }
    r += dr;
    c += dc;
  }
  return true;
}

export function flyOffset(dir: ArrowDir): { x: number; y: number } {
  if (dir === 0) return { x: 0, y: -120 };
  if (dir === 1) return { x: 120, y: 0 };
  if (dir === 2) return { x: 0, y: 120 };
  return { x: -120, y: 0 };
}
