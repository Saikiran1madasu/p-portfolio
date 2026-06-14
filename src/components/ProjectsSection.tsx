import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Term Deposit Subscription",
    description: "Predicting whether a customer will subscribe to a term deposit based on their demographic, financial, and campaign-related attributes.",
    model: "Classification Model",
    accuracy: "Optimized AUC/F1",
    dataset: "Campaign & Demographic Data",
    tags: ["Python", "EDA", "Machine Learning", "Flask"],
    githubUrl: "https://github.com/Pavankumarcheedi/Machine-learning-projects/tree/main/Term%20deposit%20subscription",
    color: "primary" as const,
  },
  {
    title: "Globalstore Sales Dashboard",
    description: "An interactive Power BI dashboard designed to analyze key sales metrics, regional performance, and profitability across different segments.",
    model: "Data Visualization",
    accuracy: "Interactive Insights",
    dataset: "Global Superstore Sales",
    tags: ["MySQL", "Power BI", "MS Excel", "Power Query"],
    githubUrl: "https://github.com/Pavankumarcheedi/Power-Bi-projects/tree/main/Sales-Project",
    color: "secondary" as const,
  },
  {
    title: "Fruit Classification",
    description: "Building a deep learning model to classify different types of fruits using Convolutional Neural Networks (CNNs).",
    model: "CNN (Conv2D)",
    accuracy: "State-of-the-Art CNN",
    dataset: "Fruit Image Dataset",
    tags: ["DL", "Kaggle", "Neural Networks", "Transfer Learning"],
    githubUrl: "https://github.com/Pavankumarcheedi/DeepLearning-CNN",
    color: "primary" as const,
  },
];

const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={sectionRef} className="relative py-32 px-6 overflow-hidden border-t border-border/40">
      {/* Background glow orbs */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-secondary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            className="font-mono text-sm text-primary mb-4 block"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
          >
            // portfolio_selection
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
        </div>

        {/* Cinematic List Layout */}
        <div className="space-y-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="group relative"
            >
              {/* Main Card Container */}
              <div className="relative glass-panel rounded-2xl p-8 md:p-10 border border-border/80 bg-background/80 backdrop-blur-xl hover:border-primary/40 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-500 group">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column: Number & Title (lg: 4 cols) */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="font-mono text-xs text-primary/60 group-hover:text-primary transition-all duration-300 group-hover:translate-x-1 inline-block">
                      0{i + 1} // project_index
                    </div>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-foreground group-hover:text-gradient transition-all duration-300">
                      {project.title}
                    </h3>
                  </div>

                  {/* Middle Column: Description, Tags & Button (lg: 5 cols) */}
                  <div className="lg:col-span-5 space-y-6">
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed font-light">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono px-3 py-1.5 rounded-lg bg-muted text-muted-foreground border border-border/50 hover:border-primary/40 hover:text-primary transition-all duration-300 cursor-default"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:shadow-[0_0_20px_hsl(160_100%_50%/0.5)] hover:-translate-y-0.5 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 group/btn"
                      >
                        <Github className="w-4 h-4 transition-transform duration-300 group-hover/btn:rotate-12 group-hover/btn:scale-110" />
                        <span>View Project</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Statistics Widget (lg: 3 cols) */}
                  <div className="lg:col-span-3 lg:border-l lg:border-border/50 lg:pl-8 space-y-4">
                    <div className="grid grid-cols-3 lg:grid-cols-1 gap-4">
                      
                      <div>
                        <span className="text-[10px] font-mono text-muted-foreground uppercase block">Model</span>
                        <span className="text-sm font-semibold text-foreground mt-0.5 block">{project.model}</span>
                      </div>

                      <div>
                        <span className="text-[10px] font-mono text-muted-foreground uppercase block">Metrics</span>
                        <span className="text-sm font-semibold text-primary mt-0.5 block">{project.accuracy}</span>
                      </div>

                      <div>
                        <span className="text-[10px] font-mono text-muted-foreground uppercase block">Dataset</span>
                        <span className="text-sm font-semibold text-secondary mt-0.5 block">{project.dataset}</span>
                      </div>

                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
