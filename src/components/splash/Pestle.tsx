import { motion } from "motion/react";

export default function Pestle({ grinding }: { grinding: boolean }) {
  return (
    <g transform="translate(212 202)">
      <motion.g initial={{ y: -320 }} animate={{ y: 0 }} transition={{ duration: 0.45, ease: "easeIn" }}>
      <motion.g style={{ originX: 0.3, originY: 1 }}
        initial={false}
        animate={grinding
          ? { y: [-45, 8, -8, -45], x: [-20, -4, 26, -20], rotate: [-8, 0, 9, -8] }
          : { y: 0, x: 24, rotate: 6 }}
        transition={grinding
          ? { duration: 0.75, times: [0, 0.5, 0.75, 1], ease: ["easeIn", "easeOut", "easeInOut"], repeat: Infinity }
          : { duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
        <path d="M-27-8C-32-32-10-46 4-68L48-165C58-188 101-172 93-147L48-48C38-26 40 4 10 9C-8 12-23 6-27-8Z"
          fill="#674A41" stroke="#3B241D" strokeWidth="5" strokeLinejoin="round" />
        <path d="M13-64L57-160" stroke="#8A6B5E" strokeWidth="8" strokeLinecap="round" />
      </motion.g>
      </motion.g>
    </g>
  );
}
