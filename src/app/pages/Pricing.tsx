import React, { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Minus } from "lucide-react";
import { Link } from "react-router";
import { cn } from "../lib/utils";

const tiers = [
  {
    name: "Starter (Prototype)",
    desc: "For research labs and small-scale prototyping.",
    monthly: "$4,999",
    annual: "$4,199",
    features: ["16 Qubit Access", "Shared Coherence Pool", "Standard API Access", "99.0% SLA", "Community Support"],
    highlighted: false,
    cta: "Start Prototyping"
  },
  {
    name: "Scale (Production)",
    desc: "Dedicated hardware for growing quantum algorithms.",
    monthly: "$14,999",
    annual: "$12,499",
    features: ["64 Qubit Dedicated", "2.5ms Coherence Time", "Priority API Access", "99.9% SLA", "24/7 Dedicated Support"],
    highlighted: true,
    cta: "Scale Now"
  },
  {
    name: "Enterprise (Custom)",
    desc: "On-premise deployment and custom architecture.",
    monthly: "Custom",
    annual: "Custom",
    features: ["128+ Qubit Custom Fabric", "Max Coherence Specs", "On-Premise Deployment", "99.99% SLA", "Dedicated Engineering Team"],
    highlighted: false,
    cta: "Contact Sales"
  }
];

const compareFeatures = [
  {
    category: "Hardware",
    items: [
      { name: "Max Qubits", starter: "16", scale: "64", enterprise: "128+" },
      { name: "Topology", starter: "Heavy Hex", scale: "Custom Grid", enterprise: "Full Custom" },
      { name: "Coherence Time", starter: "0.5ms", scale: "2.5ms", enterprise: "Up to 10ms" },
    ]
  },
  {
    category: "Service",
    items: [
      { name: "SLA Uptime", starter: "99.0%", scale: "99.9%", enterprise: "99.99%" },
      { name: "Support Level", starter: "Community", scale: "24/7 Priority", enterprise: "Dedicated Team" },
      { name: "On-premise Option", starter: false, scale: false, enterprise: true },
    ]
  }
];

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-orbitron font-bold mb-6">Transparent Pricing for the Quantum Era</h1>
          <p className="text-text-muted text-lg mb-8">
            Scale your computational power as your algorithms grow.
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className={cn("text-sm font-medium", !annual ? "text-text-primary" : "text-text-muted")}>Monthly</span>
            <button 
              onClick={() => setAnnual(!annual)}
              className="w-14 h-7 bg-glass-bg border border-glass-border rounded-full relative p-1 transition-colors"
            >
              <motion.div 
                animate={{ x: annual ? 28 : 0 }}
                className="w-5 h-5 bg-accent-cyan rounded-full shadow-md shadow-accent-cyan/50"
              />
            </button>
            <span className={cn("text-sm font-medium", annual ? "text-text-primary" : "text-text-muted")}>
              Annual <span className="text-accent-cyan text-xs ml-1">(Save 20%)</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-24">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative rounded-2xl p-8 flex flex-col h-full bg-bg-secondary",
                tier.highlighted ? "border-2 border-accent-cyan shadow-xl shadow-accent-cyan/10" : "border border-glass-border shadow-sm"
              )}
            >
              {tier.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent-cyan text-bg-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-2xl font-orbitron font-bold mb-2">{tier.name}</h3>
                <p className="text-text-muted text-sm min-h-[40px]">{tier.desc}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold">{annual ? tier.annual : tier.monthly}</span>
                  {tier.monthly !== "Custom" && <span className="text-text-muted mb-1">/mo</span>}
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map(f => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-accent-violet shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link 
                to="/contact" 
                className={cn(
                  "w-full py-3 rounded text-center font-bold transition-all",
                  tier.highlighted 
                    ? "bg-accent-cyan text-white hover:bg-accent-cyan/90 shadow-lg shadow-accent-cyan/30" 
                    : "bg-glass-bg border border-glass-border hover:bg-glass-border/50 text-text-primary"
                )}
              >
                {tier.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Feature Comparison */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-orbitron font-bold text-center mb-10">Compare Plans</h2>
          <div className="bg-bg-secondary rounded-xl border border-glass-border overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-glass-border">
                  <th className="p-6 font-orbitron text-text-muted font-normal">Features</th>
                  <th className="p-6 font-orbitron font-bold">Starter</th>
                  <th className="p-6 font-orbitron font-bold text-accent-cyan">Scale</th>
                  <th className="p-6 font-orbitron font-bold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {compareFeatures.map((section) => (
                  <React.Fragment key={section.category}>
                    <tr className="bg-bg-primary/50">
                      <td colSpan={4} className="p-4 font-bold text-accent-violet text-sm uppercase tracking-wider">
                        {section.category}
                      </td>
                    </tr>
                    {section.items.map((item, idx) => (
                      <tr key={item.name} className={cn("border-t border-glass-border/30", idx % 2 === 0 ? "bg-bg-secondary" : "bg-bg-primary/20")}>
                        <td className="p-4 pl-6 text-sm text-text-muted">{item.name}</td>
                        <td className="p-4 text-sm font-medium">
                          {typeof item.starter === 'boolean' ? (item.starter ? <CheckCircle2 className="w-4 h-4 text-accent-cyan"/> : <Minus className="w-4 h-4 text-text-muted/50"/>) : item.starter}
                        </td>
                        <td className="p-4 text-sm font-medium">
                          {typeof item.scale === 'boolean' ? (item.scale ? <CheckCircle2 className="w-4 h-4 text-accent-cyan"/> : <Minus className="w-4 h-4 text-text-muted/50"/>) : item.scale}
                        </td>
                        <td className="p-4 text-sm font-medium">
                          {typeof item.enterprise === 'boolean' ? (item.enterprise ? <CheckCircle2 className="w-4 h-4 text-accent-cyan"/> : <Minus className="w-4 h-4 text-text-muted/50"/>) : item.enterprise}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
