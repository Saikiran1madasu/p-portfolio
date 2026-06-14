import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Database, Cloud, Code, Cpu, BarChart3 } from "lucide-react";

const categories = [
  {
    icon: Brain,
    title: "Machine Learning & AI",
    items: ["Scikit-learn", "Supervised Learning", "Unsupervised Learning", "Statistical Modeling"],
  },
  {
    icon: Code,
    title: "Languages",
    items: ["Python", "SQL", "R"],
  },
  {
    icon: Database,
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "SQLite"],
  },
  {
    icon: BarChart3,
    title: "Business Intelligence",
    items: ["Power BI", "Excel", "Tableau"],
  },
  {
    icon: Cpu,
    title: "Deep Learning",
    items: ["PyTorch", "TensorFlow", "CNNs", "RNNs"],
  },
  {
    icon: Cloud,
    title: "Tools & Analytics",
    items: ["Pandas", "NumPy", "Jupyter Notebooks", "Git"],
  },
];

const TechStackSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 blur-[150px] rounded-full" />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-sm text-secondary mb-4 block">// tech_stack</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Tools & <span className="text-gradient">Technologies</span>
          </h2>
        </div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel rounded-xl p-6 group hover:glow-border-cyan transition-all duration-300"
            >
              <cat.icon className="w-8 h-8 text-primary mb-4 group-hover:drop-shadow-[0_0_8px_hsl(160_100%_50%/0.5)] transition-all" />
              <h3 className="text-lg font-bold text-foreground mb-3">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span key={item} className="text-xs font-mono px-3 py-1.5 rounded-md bg-muted text-muted-foreground">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
