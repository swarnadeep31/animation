import { motion } from "motion/react";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 1 },
  },
};

const items = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function FeatureList() {
  const features = ["Fast", " Declarative", "Power", "Home"];

  return (
    <div>
      <motion.ul variants={container} initial="hidden" animate="visible">
        {features.map((i) => (
          <motion.li variants={items} key={i}>
            {i}
          </motion.li>
        ))}

        {/* <h3>Fast</h3>
        <h3>hero</h3>
        <h3>power</h3>
        <h3>home</h3> */}
      </motion.ul>
    </div>
  );
}
