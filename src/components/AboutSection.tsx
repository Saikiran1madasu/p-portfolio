import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import aboutImg from "@/assets/about-data.png";
import { Brain, Database, BarChart3 } from "lucide-react";

const skills = [
  "Python",
  "Machine Learning",
  "MySQL",
  "Power BI",
  "Excel",
  "Deep Learning",
  "MLOps & Deployment",
  "Data Engineering",
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden border-t border-border/40">
      {/* Background glow ambient lights */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-sm text-primary mb-4 block">// biographical_profile</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            About <span className="text-gradient">Me</span>
          </h2>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Box 1: Bio (2 cols wide on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 glass-panel border border-border/80 rounded-2xl p-8 md:p-10 flex flex-col justify-between space-y-6 hover:border-primary/20 transition-all duration-300"
          >
            <div className="space-y-4">
              <span className="font-mono text-xs text-primary/80 block">// introduction</span>
              <h3 className="text-2xl font-bold text-foreground">
                Turning Complex Data Into <span className="text-gradient">Clear Action</span>
              </h3>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light">
                I am an enthusiastic and motivated Data Science fresher with a strong foundation in Python, SQL, and Machine Learning. Passionate about uncovering insights from data, I have worked on projects involving predictive modeling, data visualization, and business intelligence using tools like Power BI.
              </p>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light">
                I enjoy solving complex problems, continuously learning new technologies, and applying data-driven approaches to real-world challenges.
              </p>
            </div>
            
            <div className="flex items-center gap-3 pt-4 border-t border-border/40 font-mono text-xs text-muted-foreground">
              <span>LOCATED IN: INDIA</span>
              <span className="text-primary/40">•</span>
              <span>AVAILABLE FOR OPPORTUNITIES</span>
            </div>
          </motion.div>

          {/* Box 2: Visual Asset (1 col) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel border border-border/80 rounded-2xl overflow-hidden relative group aspect-[4/3] md:aspect-auto flex items-center justify-center min-h-[260px] hover:border-secondary/20 transition-all duration-300"
          >
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
            <img
              src={aboutImg}
              alt="Data Science Art"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-6 left-6 z-20 font-mono text-xs text-secondary tracking-widest uppercase">
              // data_aesthetics
            </div>
          </motion.div>

          {/* Box 3: Technical Skills (1 col) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-panel border border-border/80 rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-secondary/20 transition-all duration-300"
          >
            <div className="space-y-4">
              <span className="font-mono text-xs text-secondary block">// skills_inventory</span>
              <h4 className="text-lg font-bold text-foreground">Core Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-muted/50 text-foreground border border-border/80 hover:border-primary/40 hover:text-primary transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Box 4: Focus Areas (2 cols wide on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-2 glass-panel border border-border/80 rounded-2xl p-6 md:p-8 hover:border-primary/20 transition-all duration-300"
          >
            <div className="space-y-6">
              <span className="font-mono text-xs text-primary/80 block">// focus_areas</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                <div className="space-y-2.5">
                  <div className="p-2 w-fit rounded-lg bg-primary/10 border border-primary/20 text-primary">
                    <Brain className="w-5 h-5" />
                  </div>
                  <h5 className="font-bold text-sm text-foreground">Predictive Modeling</h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Building robust models that forecast future trends and events with statistical confidence.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="p-2 w-fit rounded-lg bg-secondary/10 border border-secondary/20 text-secondary">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <h5 className="font-bold text-sm text-foreground">Business Intelligence</h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Developing interactive Power BI dashboards that simplify complex metrics for stakeholders.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="p-2 w-fit rounded-lg bg-accent/10 border border-accent/20 text-accent">
                    <Database className="w-5 h-5" />
                  </div>
                  <h5 className="font-bold text-sm text-foreground">Data Engineering</h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Structuring and optimizing databases to ensure clean, structured, and fast data retrieval.
                  </p>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
