import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import dividerImg from "@/assets/divider-flow.jpg";

const ParallaxDivider = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.2, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className="relative h-[200px] md:h-[300px] overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{ y, scale }}
      >
        <img
          src={dividerImg}
          alt=""
          className="w-full h-full object-cover"
        />
      </motion.div>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background"
        style={{ opacity }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      {/* Scrolling text overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <motion.p
          className="font-mono text-sm text-primary/60 tracking-[0.3em] uppercase"
          style={{ opacity }}
        >
          ── Transforming Data Into Intelligence ──
        </motion.p>
      </div>
    </div>
  );
};

export default ParallaxDivider;
