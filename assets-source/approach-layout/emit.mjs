import fs from 'fs';
const L = JSON.parse(fs.readFileSync('layout.json', 'utf8'));
const W = L.W, H = Math.ceil(L.H);
const px = v => +(v / W * 100).toFixed(3), py = v => +(v / H * 100).toFixed(3);
const stages = L.stages.map(st => ({
  img: { x: px(st.img.x), y: py(st.img.y), w: px(st.img.w) },
  card: { x: px(st.card.x), cy: py(st.card.y + st.card.h / 2), w: px(st.card.w) },
  dot: { x: px(st.dot.x), y: py(st.dot.y) },
  pill: { x: px(st.pill.x), y: py(st.pill.y) },
}));
const out = `/* --------------------------------------------------------------------------
   Desktop composition for the Our Approach journey (generated, do not hand-edit
   individual numbers — regenerate from the layout script instead).

   The path is the connecting line traced from the approved Figma reference,
   scaled to a ${W} × ${H} canvas and smoothed into one Catmull-Rom Bézier.
   Photos and panels were placed around it with a clearance solver: the line
   keeps ≥12px from every photo silhouette and panel, elements keep ≥16px from
   each other. All positions are % of the canvas, so the composition scales
   uniformly with the container.
   -------------------------------------------------------------------------- */

export const JOURNEY_CANVAS = { width: ${W}, height: ${H} } as const;

export const JOURNEY_PATH =
  "${L.d}";

export type StageLayout = {
  /** photo box: left/top/width, % of canvas */
  img: { x: number; y: number; w: number };
  /** panel: left, vertical centre, width — % of canvas */
  card: { x: number; cy: number; w: number };
  /** yellow marker on the path (centre), % of canvas */
  dot: { x: number; y: number };
  /** number label beside the path (centre), % of canvas */
  pill: { x: number; y: number };
};

export const STAGE_LAYOUT: StageLayout[] = [
${stages.map(st => '  ' + JSON.stringify(st).replace(/"(\w+)":/g, '$1: ').replace(/,/g, ', ').replace(/\{/g, '{ ').replace(/\}/g, ' }')).join(',\n')},
];
`;
fs.writeFileSync(process.argv[2], out);
console.log(W, H, L.d.length);
