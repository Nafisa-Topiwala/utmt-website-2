/* --------------------------------------------------------------------------
   Desktop composition for the Our Approach journey (1180 × 1410 canvas).

   The connecting line is a single continuous centripetal Catmull-Rom cubic
   Bézier path that begins directly underneath Stage 01's badge ("01"),
   weaves smoothly between all six photographs and editorial panels with
   elongated S-curves, and ends precisely at the centre of Stage 06's
   yellow marker dot.
   -------------------------------------------------------------------------- */

export const JOURNEY_CANVAS = { width: 1180, height: 1410 } as const;

export const JOURNEY_PATH =
  "M 804.8 47.8 C 800.8 75.9, 806.1 115.9, 790.6 149.5 C 770.4 193.2, 686.3 235.3, 675.0 279.2 C 666.1 313.6, 686.1 347.8, 698.6 383.5 C 712.9 424.5, 755.1 469.1, 759.9 510.4 C 764.2 546.9, 757.6 583.9, 736.3 617.6 C 707.2 663.8, 589.6 698.4, 573.5 744.5 C 561.7 778.2, 585.1 815.6, 599.4 851.6 C 615.7 892.6, 664.4 934.7, 670.2 975.7 C 675.3 1011.7, 665.7 1049.5, 644.3 1082.9 C 615.8 1127.4, 514.9 1160.0, 490.9 1204.1 C 473.6 1236.0, 484.0 1277.6, 481.4 1305.7";

export type StageLayout = {
  /** photo box: left/top/width, % of canvas */
  img: { x: number; y: number; w: number };
  /** panel: left, vertical centre, width — % of canvas */
  card: { x: number; cy: number; w: number };
  /** yellow marker on the path (centre), % of canvas */
  dot: { x: number; y: number };
  /** number label on the path (centre), % of canvas */
  pill: { x: number; y: number };
};

export const STAGE_LAYOUT: StageLayout[] = [
  { img: { x: 34.4, y: 3.6, w: 29.4 }, card: { x: 69.4, cy: 10.6, w: 31.6 }, dot: { x: 67.0, y: 10.6 }, pill: { x: 68.2, y: 2.4 } },
  { img: { x: 62.0, y: 20.4, w: 29.4 }, card: { x: 22.6, cy: 27.2, w: 34.0 }, dot: { x: 59.2, y: 27.2 }, pill: { x: 57.2, y: 19.8 } },
  { img: { x: 29.8, y: 37.0, w: 29.4 }, card: { x: 65.0, cy: 43.8, w: 34.4 }, dot: { x: 62.4, y: 43.8 }, pill: { x: 64.4, y: 36.2 } },
  { img: { x: 53.6, y: 53.6, w: 29.4 }, card: { x: 13.8, cy: 60.4, w: 34.4 }, dot: { x: 50.8, y: 60.4 }, pill: { x: 48.6, y: 52.8 } },
  { img: { x: 22.0, y: 70.0, w: 29.4 }, card: { x: 57.2, cy: 76.8, w: 34.4 }, dot: { x: 54.6, y: 76.8 }, pill: { x: 56.8, y: 69.2 } },
  { img: { x: 43.6, y: 85.4, w: 29.4 }, card: { x: 3.8, cy: 92.6, w: 34.4 }, dot: { x: 40.8, y: 92.6 }, pill: { x: 41.6, y: 85.4 } },
];
