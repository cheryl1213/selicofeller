import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { CheckCircle2, ChevronRight, Cpu } from "lucide-react";
import { cn } from "../lib/utils";

const products = [
  {
    id: 1,
    name: "Q-Core Alpha",
    category: "Logic Chips",
    image: "https://images.unsplash.com/photo-1617839625591-e5a789593135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFudHVtJTIwY2hpcHxlbnwxfHx8fDE3ODAxNDA1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    specs: { qubits: "128", coherence: "1.2ms", fidelity: "99.9%" }
  },
  {
    id: 2,
    name: "Nexus Tensor X",
    category: "Logic Chips",
    image: "https://images.unsplash.com/photo-1675602487652-3a4d8cdada94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNyb2NoaXAlMjBjbG9zZXVwfGVufDF8fHx8MTc4MDE0MDU3OHww&ixlib=rb-4.1.0&q=80&w=1080",
    specs: { qubits: "256", coherence: "2.5ms", fidelity: "99.95%" }
  },
  {
    id: 3,
    name: "Void-Link Fabric",
    category: "Interconnects",
    image: "https://images.unsplash.com/photo-1672307613484-3254a04651fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW1pY29uZHVjdG9yJTIwd2FmZXJ8ZW58MXx8fHwxNzgwMTQwNTc4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    specs: { qubits: "N/A", coherence: "Zero Latency", fidelity: "Optic Bridge" }
  },
  {
    id: 4,
    name: "Quantum RAM V2",
    category: "Memory",
    image: "https://images.unsplash.com/photo-1592659762303-90081d34b277?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXJjdWl0JTIwYm9hcmQlMjBtYWNyb3xlbnwxfHx8fDE3ODAxMDcxMTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    specs: { qubits: "1024", coherence: "10ms", fidelity: "99.8%" }
  },
  {
    id: 5,
    name: "Q-Core Beta",
    category: "Logic Chips",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjByYWNrfGVufDF8fHx8MTc4MDE0MDU3OHww&ixlib=rb-4.1.0&q=80&w=1080",
    specs: { qubits: "64", coherence: "0.8ms", fidelity: "99.5%" }
  },
  {
    id: 6,
    name: "Entanglement Router",
    category: "Interconnects",
    image: "https://images.unsplash.com/photo-1617839625591-e5a789593135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFudHVtJTIwY2hpcHxlbnwxfHx8fDE3ODAxNDA1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    specs: { qubits: "N/A", coherence: "Real-time", fidelity: "Mesh" }
  }
];

export function Products() {
  const [activeTab, setActiveTab] = useState("All");
  const categories = ["All", "Logic Chips", "Memory", "Interconnects"];

  const filteredProducts = activeTab === "All" ? products : products.filter(p => p.category === activeTab);

  return (
    <div className="py-16 md:py-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-orbitron font-bold mb-6">Quantum Architectures</h1>
          <p className="text-text-muted text-lg">
            Explore our state-of-the-art quantum processors, high-fidelity memory modules, and zero-latency interconnects.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={cn(
                "px-6 py-2 rounded-full border transition-all text-sm font-medium",
                activeTab === cat
                  ? "border-accent-cyan bg-accent-cyan/10 text-accent-cyan shadow-md shadow-accent-cyan/20"
                  : "border-glass-border bg-glass-bg text-text-muted hover:text-text-primary hover:border-text-muted"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-bg-secondary rounded-xl overflow-hidden border border-glass-border hover:border-accent-cyan/50 transition-colors group flex flex-col"
              >
                <div className="h-56 overflow-hidden relative border-b border-glass-border">
                  <div className="absolute top-4 right-4 z-20 bg-bg-primary/80 backdrop-blur-md px-3 py-1 rounded text-xs font-bold border border-glass-border text-accent-cyan">
                    {p.category}
                  </div>
                  <div className="absolute inset-0 bg-accent-cyan/10 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors" />
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-orbitron font-bold mb-4 flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-accent-violet" />
                    {p.name}
                  </h3>
                  
                  <div className="space-y-3 mb-8 flex-1">
                    <div className="flex justify-between items-center pb-2 border-b border-glass-border/30">
                      <span className="text-text-muted text-sm">Qubits</span>
                      <span className="font-medium text-text-primary">{p.specs.qubits}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-glass-border/30">
                      <span className="text-text-muted text-sm">Coherence Time</span>
                      <span className="font-medium text-text-primary">{p.specs.coherence}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-glass-border/30">
                      <span className="text-text-muted text-sm">Gate Fidelity</span>
                      <span className="font-medium text-text-primary">{p.specs.fidelity}</span>
                    </div>
                  </div>

                  <Link to="/contact" className="w-full flex items-center justify-center gap-2 py-3 bg-glass-bg border border-glass-border rounded hover:bg-glass-bg/80 hover:text-accent-cyan transition-colors font-medium">
                    View Full Specs <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
