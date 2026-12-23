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
