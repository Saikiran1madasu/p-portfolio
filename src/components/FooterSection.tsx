import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { useRef } from "react";
import footerBg from "@/assets/footer-bg.jpg";

const FooterSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [40, 0]);

  return (
    <footer ref={ref} className="relative py-32 px-6 overflow-hidden">
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY, scale: bgScale }}
      >
        <img src={footerBg} alt="" className="w-full h-full object-cover opacity-20" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

      {/* Glow effect */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 blur-[150px] rounded-full"
        animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.1, 0.9] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <motion.h2
          className="text-3xl md:text-5xl font-bold mb-4 text-foreground"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Designing Intelligence.{" "}
          <span className="text-gradient neon-glow">Building the Future.</span>
        </motion.h2>
        <motion.p
          className="text-muted-foreground mb-12 max-w-md mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Open to collaborations, internships, and data-driven challenges. Let's connect!
        </motion.p>

        <motion.div
          className="flex justify-center gap-4 mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          {[
            { icon: Github, label: "GitHub", href: "https://github.com/Pavankumarcheedi" },
            { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/pavankumarcheedi/" },
            { icon: Mail, label: "Email", href: "mailto:cheedipavankumar@gmail.com" },
            { icon: Phone, label: "Phone", href: "tel:+918885538333" },
          ].map(({ icon: Icon, label, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl glass-panel flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-border transition-all duration-300"
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="w-5 h-5" />
            </motion.a>
          ))}
        </motion.div>

        <p className="text-xs text-muted-foreground font-mono">
          © 2026 copyrights. All rights are reserved.
        </p>
      </motion.div>
    </footer>
  );
};

export default FooterSection;
