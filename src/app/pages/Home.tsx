import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll, useTransform as useScrollTransform } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Cpu, Factory, Truck, CheckCircle2, ChevronRight, User, Calendar, MapPin } from "lucide-react";
import { cn } from "../lib/utils";

// Reusable 3D Tilt Card wrapper
function TiltCard({ children, className, intensity = 15 }: { children: React.ReactNode, className?: string, intensity?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [`${intensity}deg`, `-${intensity}deg`]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [`-${intensity}deg`, `${intensity}deg`]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={cn("perspective-1000", className)}
    >
      {children}
    </motion.div>
  );
}

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

function HeroSection() {
  const { scrollY } = useScroll();
  const y1 = useScrollTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useScrollTransform(scrollY, [0, 1000], [0, -100]);

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Dynamic light background */}
      <div className="absolute inset-0 z-0 bg-bg-primary">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--color-accent-cyan)_0%,transparent_30%)] opacity-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,var(--color-accent-violet)_0%,transparent_30%)] opacity-10" />
        <div className="absolute inset-0 bg-[linear-gradient(var(--color-glass-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-glass-border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
      </div>

      <div className="container relative z-10 mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-2xl"
        >
          <motion.div variants={fadeInUp} className="inline-block mb-6 px-4 py-1.5 rounded-full border border-accent-cyan/30 bg-accent-cyan/5 backdrop-blur-sm">
            <span className="text-accent-cyan text-sm font-medium tracking-wide uppercase">Next-Gen Quantum Processing</span>
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-orbitron font-bold mb-6 leading-tight text-text-primary">
            The Architecture of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-violet">
              Tomorrow's Computing
            </span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-text-muted mb-10 max-w-xl">
            We design, manufacture, and supply premium quantum chips that power the next wave of enterprise innovation and scientific discovery.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-4">
            <Link to="/products" className="w-full sm:w-auto px-8 py-4 bg-accent-cyan text-white font-bold rounded flex items-center justify-center gap-2 hover:bg-accent-cyan/90 transition-all shadow-lg shadow-accent-cyan/30">
              Explore Chips <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-glass-bg border border-glass-border text-text-primary font-bold rounded flex items-center justify-center hover:bg-glass-border/30 transition-all backdrop-blur-md">
              Get a Quote
            </Link>
          </motion.div>
        </motion.div>

        {/* 3D Hero Graphic */}
        <motion.div style={{ y: y1 }} className="relative perspective-1000 hidden lg:block">
          <TiltCard intensity={25} className="w-full h-full relative">
            <motion.div 
              style={{ translateZ: "50px" }}
              className="absolute inset-0 bg-gradient-to-tr from-accent-cyan/20 to-accent-violet/20 rounded-full blur-3xl"
            />
            <motion.img 
              style={{ translateZ: "100px" }}
              src="https://images.unsplash.com/photo-1617839625591-e5a789593135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFudHVtJTIwY2hpcHxlbnwxfHx8fDE3ODAxNDA1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="Quantum Chip" 
              className="w-full max-w-md mx-auto rounded-2xl shadow-2xl border-4 border-glass-bg object-cover h-[500px]"
            />
            {/* Floating 3D Elements */}
            <motion.div 
              style={{ translateZ: "150px" }}
              className="absolute -bottom-10 -left-10 bg-bg-secondary p-4 rounded-xl border border-glass-border shadow-xl backdrop-blur-md"
            >
              <div className="text-sm font-bold text-accent-cyan font-orbitron mb-1">Q-Core Alpha</div>
              <div className="text-xs text-text-muted">128 Qubits • 1.2ms Coherence</div>
            </motion.div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}

function WhatWeDoIntro() {
  const services = [
    {
      icon: <Cpu className="w-8 h-8 text-accent-cyan" />,
      title: "Design",
      desc: "Custom architectures optimized for specific algorithmic workloads."
    },
    {
      icon: <Factory className="w-8 h-8 text-accent-violet" />,
      title: "Manufacturing",
      desc: "State-of-the-art 0.4nm fabrication facilities with perfect yield rates."
    },
    {
      icon: <Truck className="w-8 h-8 text-accent-cyan" />,
      title: "Supply",
      desc: "Global secure logistics ensuring your quantum infrastructure arrives intact."
    }
  ];

  return (
    <section className="py-24 bg-bg-secondary border-y border-glass-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-4">End-to-End Excellence</h2>
          <p className="text-text-muted max-w-2xl mx-auto">From theoretical physics to physical hardware, we control the entire quantum lifecycle.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <TiltCard key={i} intensity={10}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                style={{ translateZ: "20px" }}
                className="bg-bg-primary border border-glass-border p-8 rounded-xl shadow-lg hover:shadow-accent-cyan/10 transition-all h-full"
              >
                <div className="mb-6 p-4 bg-glass-bg border border-glass-border inline-block rounded-lg">
                  {s.icon}
                </div>
                <h3 className="text-xl font-orbitron font-bold mb-3">{s.title}</h3>
                <p className="text-text-muted">{s.desc}</p>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductsIntro() {
  const products = [
    {
      id: 1,
      name: "Q-Core Alpha",
      image: "https://images.unsplash.com/photo-1617839625591-e5a789593135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFudHVtJTIwY2hpcHxlbnwxfHx8fDE3ODAxNDA1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      specs: ["128 Qubits", "1.2ms Coherence", "99.9% Fidelity"]
    },
    {
      id: 2,
      name: "Nexus Tensor X",
      image: "https://images.unsplash.com/photo-1675602487652-3a4d8cdada94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNyb2NoaXAlMjBjbG9zZXVwfGVufDF8fHx8MTc4MDE0MDU3OHww&ixlib=rb-4.1.0&q=80&w=1080",
      specs: ["256 Qubits", "2.5ms Coherence", "99.95% Fidelity"]
    },
    {
      id: 3,
      name: "Void-Link Fabric",
      image: "https://images.unsplash.com/photo-1672307613484-3254a04651fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW1pY29uZHVjdG9yJTIwd2FmZXJ8ZW58MXx8fHwxNzgwMTQwNTc4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      specs: ["Quantum Interconnect", "Zero Latency", "Optic Bridge"]
    }
  ];

  return (
    <section className="py-24 bg-bg-primary overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-4">Featured Architectures</h2>
            <p className="text-text-muted max-w-xl">Our flagship models powering today's leading quantum research and enterprise workloads.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/products" className="text-accent-cyan hover:text-accent-cyan/80 flex items-center gap-2 font-bold bg-accent-cyan/10 px-4 py-2 rounded-full transition-colors">
              View Product Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <TiltCard key={p.id} intensity={15}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-bg-secondary rounded-xl border border-glass-border shadow-lg hover:shadow-accent-violet/20 transition-all flex flex-col overflow-hidden h-full"
                style={{ translateZ: "30px" }}
              >
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-accent-cyan/5 mix-blend-overlay z-10" />
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-orbitron font-bold mb-4">{p.name}</h3>
                  <ul className="space-y-2 mb-6 flex-1">
                    {p.specs.map(spec => (
                      <li key={spec} className="flex items-center text-sm text-text-muted gap-2">
                        <CheckCircle2 className="w-4 h-4 text-accent-cyan" /> {spec}
                      </li>
                    ))}
                  </ul>
                  <Link to="/products" className="w-full block text-center py-2 border border-glass-border rounded hover:bg-glass-border/30 transition-colors text-sm font-bold text-accent-cyan">
                    View Specs
                  </Link>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingIntro() {
  const tiers = [
    { name: "Starter", desc: "For research labs and small-scale prototyping.", price: "$4,999", cta: "View Plan" },
    { name: "Scale", desc: "Dedicated hardware for growing algorithms.", price: "$14,999", highlighted: true, cta: "Scale Now" },
    { name: "Enterprise", desc: "On-premise deployment and custom architecture.", price: "Custom", cta: "Contact Sales" }
  ];

  return (
    <section className="py-24 bg-bg-secondary border-y border-glass-border relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--color-glass-border)_0%,transparent_50%)]" />
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-4">Transparent Pricing</h2>
          <p className="text-text-muted max-w-2xl mx-auto">Scale your computational power as your algorithms grow.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <TiltCard key={tier.name} intensity={10}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ translateZ: tier.highlighted ? "40px" : "20px" }}
                className={cn(
                  "rounded-2xl p-8 flex flex-col h-full bg-bg-primary shadow-xl",
                  tier.highlighted ? "border-2 border-accent-cyan shadow-accent-cyan/20 scale-105" : "border border-glass-border"
                )}
              >
                {tier.highlighted && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent-cyan text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-orbitron font-bold mb-2">{tier.name}</h3>
                <p className="text-text-muted text-sm min-h-[40px] mb-6">{tier.desc}</p>
                <div className="flex items-end gap-1 mb-8">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.price !== "Custom" && <span className="text-text-muted mb-1">/mo</span>}
                </div>
                <div className="mt-auto">
                  <Link 
                    to="/pricing" 
                    className={cn(
                      "w-full block py-3 rounded text-center font-bold transition-all",
                      tier.highlighted 
                        ? "bg-accent-cyan text-white hover:bg-accent-cyan/90 shadow-lg shadow-accent-cyan/30" 
                        : "bg-glass-bg border border-glass-border hover:bg-glass-border/40 text-text-primary"
                    )}
                  >
                    {tier.cta}
                  </Link>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutAndBlogIntro() {
  return (
    <section className="py-24 bg-bg-primary">
      <div className="container mx-auto px-6 max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* About Section */}
        <div>
          <h2 className="text-3xl font-orbitron font-bold mb-6">Our Trajectory</h2>
          <p className="text-text-muted mb-8 text-lg">
            At Silico Feller, we believe the next leap in human progress requires a fundamental shift in computing architecture. We are dedicated to building the most reliable, scalable, and powerful quantum processors on the planet.
          </p>
          <TiltCard intensity={15} className="mb-8">
            <div className="relative h-64 rounded-xl overflow-hidden shadow-lg border border-glass-border" style={{ translateZ: "20px" }}>
              <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjByYWNrfGVufDF8fHx8MTc4MDE0MDU3OHww&ixlib=rb-4.1.0&q=80&w=1080" alt="Laboratory" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 text-text-primary">
                <div className="font-orbitron font-bold text-xl mb-1">State-of-the-art Facility</div>
                <div className="text-sm font-medium text-accent-cyan">ISO 9001 Certified • 0.4nm Process</div>
              </div>
            </div>
          </TiltCard>
          <Link to="/about" className="inline-flex items-center gap-2 font-bold text-accent-violet hover:text-accent-violet/80 transition-colors">
            Discover Our Story <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Blog Section */}
        <div>
          <h2 className="text-3xl font-orbitron font-bold mb-6">Latest Insights</h2>
          <div className="space-y-6 mb-8">
            <TiltCard intensity={5}>
              <Link to="/blog" className="block bg-bg-secondary p-6 rounded-xl border border-glass-border hover:border-accent-cyan/40 transition-colors shadow-sm" style={{ translateZ: "10px" }}>
                <div className="text-xs font-bold text-accent-violet uppercase tracking-wider mb-2">Research</div>
                <h3 className="text-xl font-orbitron font-bold mb-3">Achieving 99.99% Gate Fidelity: Our Journey</h3>
                <div className="flex items-center gap-4 text-sm text-text-muted">
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> Dr. Elena Rostova</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> May 15, 2026</span>
                </div>
              </Link>
            </TiltCard>
            <TiltCard intensity={5}>
              <Link to="/blog" className="block bg-bg-secondary p-6 rounded-xl border border-glass-border hover:border-accent-cyan/40 transition-colors shadow-sm" style={{ translateZ: "10px" }}>
                <div className="text-xs font-bold text-accent-violet uppercase tracking-wider mb-2">Industry</div>
                <h3 className="text-xl font-orbitron font-bold mb-3">The Future of Quantum Supply Chains</h3>
                <div className="flex items-center gap-4 text-sm text-text-muted">
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> James Chen</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> April 28, 2026</span>
                </div>
              </Link>
            </TiltCard>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 font-bold text-accent-cyan hover:text-accent-cyan/80 transition-colors">
            Read Engineering Blog <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="py-24 relative overflow-hidden bg-bg-secondary border-t border-glass-border">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-accent-cyan)_0%,transparent_50%)] opacity-5" />
      <TiltCard intensity={10} className="container mx-auto px-6 max-w-4xl text-center relative z-10">
        <div style={{ translateZ: "30px" }} className="bg-bg-primary p-12 rounded-3xl border border-glass-border shadow-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold mb-6"
          >
            Ready to Power the <span className="text-accent-cyan">Quantum Era?</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-muted mb-10 max-w-xl mx-auto"
          >
            Contact our engineering team to discuss your architecture requirements and get a custom quote.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-accent-cyan text-white font-bold rounded hover:bg-accent-cyan/90 transition-all shadow-lg shadow-accent-cyan/30">
              Contact Enterprise Sales <MapPin className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </TiltCard>
    </section>
  );
}

export function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <WhatWeDoIntro />
      <ProductsIntro />
      <PricingIntro />
      <AboutAndBlogIntro />
      <CTABanner />
    </div>
  );
}
