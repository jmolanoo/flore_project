import { motion as Motion } from "framer-motion";

const SpawnAnimation = ({ children }) => {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {children}
    </Motion.div>
  );
};

export default SpawnAnimation;
