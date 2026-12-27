import { motion } from "motion/react";
import logo from "../../assets/dapur-laras-logo.png";

const up = (delay: number) => ({
  initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
});

export default function BrandReveal() {
  return (
    <motion.div className="dl-brand" exit={{ y: -40, scale: 0.94, opacity: 0 }} transition={{ duration: 0.5 }}>
      <motion.img src={logo} alt="Dapur Laras" width="900" height="900" className="dl-logo"
        initial={{ opacity: 0, scale: 0.8, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 13 }} />
      <motion.h1 {...up(0.35)}>Rasa Autentik, Warisan Nusantara</motion.h1>
      <motion.p {...up(0.6)}>Menghadirkan kelezatan sambal khas berbagai daerah Indonesia.</motion.p>
    </motion.div>
  );
}
