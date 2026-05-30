import { motion } from "motion/react";
import { Clock, Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router";

const posts = [
  {
    id: 1,
    title: "Achieving 99.99% Gate Fidelity: Our Journey with Q-Core Alpha",
    author: "Dr. Elena Rostova",
    date: "May 15, 2026",
    readTime: "8 min read",
    tag: "Research",
    image: "https://images.unsplash.com/photo-1617839625591-e5a789593135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFudHVtJTIwY2hpcHxlbnwxfHx8fDE3ODAxNDA1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    title: "The Future of Quantum Supply Chains",
    author: "James Chen",
    date: "April 28, 2026",
    readTime: "5 min read",
    tag: "Industry",
    image: "https://images.unsplash.com/photo-1672307613484-3254a04651fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW1pY29uZHVjdG9yJTIwd2FmZXJ8ZW58MXx8fHwxNzgwMTQwNTc4fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    title: "Integrating Tensor X with Classical Infrastructure",
    author: "Sarah Jenkins",
    date: "April 10, 2026",
    readTime: "12 min read",
    tag: "Tutorial",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjByYWNrfGVufDF8fHx8MTc4MDE0MDU3OHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 4,
    title: "Breakthroughs in Superconducting Interconnects",
    author: "Dr. Alistair Vance",
    date: "March 22, 2026",
    readTime: "10 min read",
    tag: "Research",
    image: "https://images.unsplash.com/photo-1592659762303-90081d34b277?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXJjdWl0JTIwYm9hcmQlMjBtYWNyb3xlbnwxfHx8fDE3ODAxMDcxMTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

export function Blog() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-orbitron font-bold mb-6">Signals from the Noise</h1>
          <p className="text-text-muted text-lg">
            Latest updates, research breakthroughs, and industry insights from the engineering team at Silico Feller.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-bg-secondary rounded-xl overflow-hidden border border-glass-border hover:border-accent-cyan/40 transition-colors group flex flex-col"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute top-4 left-4 z-20 bg-bg-primary/90 backdrop-blur-md px-3 py-1 rounded text-xs font-bold border border-glass-border text-accent-violet uppercase tracking-wider">
                  {post.tag}
                </div>
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-orbitron font-bold mb-4 group-hover:text-accent-cyan transition-colors line-clamp-2">
                  <Link to="#">{post.title}</Link>
                </h3>
                
                <div className="mt-auto space-y-3">
                  <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
                    <div className="flex items-center gap-1.5"><User className="w-4 h-4"/> {post.author}</div>
                    <div className="flex items-center gap-1.5"><Calendar className="w-4 h-4"/> {post.date}</div>
                    <div className="flex items-center gap-1.5"><Clock className="w-4 h-4"/> {post.readTime}</div>
                  </div>
                  
                  <div className="pt-4 mt-4 border-t border-glass-border/30">
                    <Link to="#" className="text-accent-cyan font-medium text-sm flex items-center gap-2 hover:gap-3 transition-all">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
