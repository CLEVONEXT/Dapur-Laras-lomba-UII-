import { motion } from "motion/react";

const chili = (c: string) => (
  <>
    <path d="M-30-6C-10-16 18-8 34 14C10 10-16 14-30 6Z" fill={c} stroke="#6E1914" strokeWidth="2.5" />
    <path d="M-30 0q-10-2-12-14" fill="none" stroke="#6B7040" strokeWidth="5" strokeLinecap="round" />
  </>
);
const bulb = (fill: string, line: string) => (
  <>
    <path d="M0-24C4-12 22-8 20 8S6 22 0 22S-18 24-20 8S-4-12 0-24Z" fill={fill} stroke={line} strokeWidth="2.5" />
    <path d="M0-16Q-12 4-5 20M0-16Q12 4 6 20" fill="none" stroke={line} strokeWidth="1.5" />
  </>
);
// x,y = posisi akhir di cobekan; from = arah datang; spin = rotasi awal
const ITEMS = [
  { x: 135, y: 194, from: [-90, -300], spin: -160, art: chili("#B62920") },
  { x: 258, y: 190, from: [100, -280], spin: 200, art: chili("#8F211B") },
  { x: 188, y: 182, from: [-20, -320], spin: -90, art: bulb("#A4505C", "#6B2F3A") },
  { x: 225, y: 204, from: [130, -240], spin: 120, art: bulb("#F4E9D6", "#B89C74") },
  { x: 108, y: 184, from: [-140, -200], spin: -220, art: (
    <><circle r="24" fill="#C8432C" stroke="#8F211B" strokeWidth="2.5" />
      <path d="M0-22l-10-6 8 10-8 4 12 0 10 6-4-10 10-6-14 2Z" fill="#6B7040" /></>) },
  { x: 290, y: 200, from: [60, -300], spin: 260, art: <g transform="scale(.7)">{chili("#D0531F")}</g> },
  { x: 165, y: 210, from: [-60, -260], spin: 90, art: (
    <rect x="-17" y="-12" width="34" height="24" rx="6" fill="#6E4A3A" stroke="#3B241D" strokeWidth="2.5" />) },
  { x: 245, y: 214, from: [40, -330], spin: -120, art: (
    <><path d="M-24 0Q-4-20 24 0Q-4 18-24 0Z" fill="#6B7040" />
      {[[-8,10],[4,16],[14,9],[-18,16]].map(([x,y]) => <rect key={x} x={x} y={y} width="5" height="5" fill="#FFFDF8" />)}</>) },
];

export default function Ingredients({ scene }: { scene: number }) {
  return (
    <motion.g style={{ transformOrigin: "200px 210px", transformBox: "view-box" }}
      animate={scene >= 2 ? { scaleY: 0.3, opacity: 0 } : { scaleY: 1, opacity: 1 }}
      transition={{ duration: 2.4, delay: 0.4, ease: "easeInOut" }}>
      {ITEMS.map(({ x, y, from, spin, art }, i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <motion.g
            initial={{ x: from[0], y: from[1], rotate: spin, opacity: 0 }}
            animate={{ x: 0, y: [from[1], 0, -18, 0], rotate: 0, opacity: 1 }}
            transition={{
              delay: i * 0.3, duration: 0.95,
              x: { delay: i * 0.3, duration: 0.65, ease: "linear" },
              y: { delay: i * 0.3, duration: 0.95, times: [0, 0.68, 0.84, 1], ease: ["easeIn", "easeOut", "easeIn"] },
              opacity: { delay: i * 0.3, duration: 0.15 },
            }}>
            {art}
          </motion.g>
        </g>
      ))}
    </motion.g>
  );
}
