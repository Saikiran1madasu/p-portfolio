import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const posts = [
  {
    title: "Scaling Transformers: Lessons from Production",
    category: "MLOps",
    date: "Mar 2026",
    readTime: "8 min",
  },
  {
    title: "Few-Shot Learning with Prototypical Networks",
    category: "Research",
    date: "Jan 2026",
    readTime: "12 min",
  },
  {
    title: "Building Real-Time ML Pipelines with Kafka + PyTorch",
    category: "Engineering",
    date: "Nov 2025",
    readTime: "10 min",
  },
];

const BlogSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="blog" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-sm text-secondary mb-4 block">// research_&_blog</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Latest <span className="text-gradient">Insights</span>
          </h2>
        </div>

        <div ref={ref} className="space-y-4">
          {posts.map((post, i) => (
            <motion.a
              key={post.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex items-center justify-between glass-panel rounded-xl p-6 hover:glow-border transition-all duration-300 cursor-pointer"
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{post.date} · {post.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground group-hover:text-gradient transition-colors">
                  {post.title}
                </h3>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-1 group-hover:-translate-y-1 flex-shrink-0 ml-4" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
