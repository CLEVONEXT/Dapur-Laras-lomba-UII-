import { motion } from "motion/react";

const BITS = [[125,190,-20],[160,205,35],[205,181,10],[245,200,-35],[282,188,20],[190,212,-8],[230,214,40]];
const SEEDS = [[145,193],[172,184],[186,203],[215,196],[238,185],[263,208],[118,200],[222,219],[158,218],[276,197]];

export default function SambalAnimation({ done }: { done: boolean }) {
  return (
    <motion.g style={{ transformOrigin: "200px 200px", transformBox: "view-box" }}
      initial={{ opacity: 0, scale: 0.55 }}
      animate={done ? { opacity: 1, scale: [1, 1.025, 1] } : { opacity: 1, scale: 1 }}
      transition={done ? { duration: 1.6, ease: "easeInOut" } : { duration: 2.6, ease: "easeInOut" }}>
      <path d="M80 196Q84 176 108 180Q122 164 148 172Q170 158 196 169Q220 158 246 170Q272 164 290 180Q320 178 320 196Q306 226 200 230Q94 226 80 196Z"
        fill="#A8281D" />
      <path d="M108 195Q150 174 196 188T296 192Q260 220 200 219T108 195Z" fill="#C23A24" />
      {BITS.map(([x,y,r]) => (
        <path key={x} d="M-11-3Q0-9 12 1Q0 7-11-3Z" fill="#7C1C17" transform={`translate(${x} ${y}) rotate(${r})`} />
      ))}
      {SEEDS.map(([x,y]) => <ellipse key={x} cx={x} cy={y} rx="4" ry="3" fill="#EBC777" />)}
      <motion.path d="M118 187q22-12 46-9M222 176q24-2 42 8" fill="none" stroke="#F3A27A" strokeWidth="4" strokeLinecap="round"
        animate={{ opacity: [0.35, 0.75, 0.35] }} transition={{ duration: 2, repeat: Infinity }} />
    </motion.g>
  );
}
