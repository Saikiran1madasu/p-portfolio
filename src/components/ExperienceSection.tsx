import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin, BarChart3, Database, Brain } from "lucide-react";

const experiences = [
  {
    role: "Data Scientist / Data Analyst",
    company: "Intexmmedia Private Limited",
    period: "June 2023 — June 2024",
    location: "India",
    description: "Conducted exploratory data analysis, built interactive Power BI dashboards, and designed predictive machine learning models to optimize business operations and insights.",
    highlights: [
      {
        icon: BarChart3,
        title: "Sales Dashboards",
        desc: "Designed and deployed interactive Power BI sales dashboards for key stakeholders.",
      },
      {
        icon: Database,
        title: "Data Pipelines",
        desc: "Engineered automated data extraction pipelines using SQL and Python.",
      },
      {
        icon: Brain,
        title: "Predictive Models",
        desc: "Built predictive models for customer segmentation and business forecasting.",
      },
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative py-28 px-6 overflow-hidden border-t border-border/45">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-sm text-primary mb-4 block">// career_journey</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Experience <span className="text-gradient">Timeline</span>
          </h2>
        </div>

        {/* Unified Card Layout */}
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: i * 0.15 }}
            className="glass-panel rounded-2xl border border-border/80 p-8 md:p-10 hover:border-primary/30 transition-all duration-300 shadow-2xl relative overflow-hidden group space-y-8"
          >
            {/* Ambient inner card glow */}
            <div className="absolute -right-20 -top-20 w-48 h-48 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-all duration-500" />
            
            {/* Header info */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Briefcase className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-widest font-mono">// professional_milestone</span>
                </div>
                <h3 className="text-3xl font-extrabold text-foreground tracking-tight">{exp.role}</h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  <span className="text-secondary font-semibold">{exp.company}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-muted-foreground/80" />
                    {exp.location}
                  </span>
                  <span>•</span>
                  <span className="text-primary font-mono font-medium">1 Year Experience</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light max-w-3xl">
              {exp.description}
            </p>

            {/* Key Highlights Grid */}
            <div className="space-y-4 pt-2">
              <span className="text-xs uppercase tracking-widest font-mono text-foreground/80 block">// core_contributions</span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {exp.highlights.map((highlight, idx) => {
                  const Icon = highlight.icon;
                  return (
                    <div
                      key={idx}
                      className="glass-panel border border-border/60 hover:border-secondary/40 rounded-xl p-5 space-y-3 transition-all duration-300 bg-muted/20"
                    >
                      <div className="p-2 w-fit rounded-lg bg-secondary/10 border border-secondary/20 text-secondary">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-sm text-foreground">{highlight.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{highlight.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default ExperienceSection;
