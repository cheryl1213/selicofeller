import { motion } from "motion/react";

const timeline = [
  { year: "2019", title: "Inception", desc: "Silico Feller founded by a team of physicists and semiconductor engineers." },
  { year: "2021", title: "First Tape-out", desc: "Successful fabrication of our first 16-qubit prototype chip." },
  { year: "2023", title: "Series B", desc: "$150M raised to scale our 0.4nm manufacturing facility." },
  { year: "2025", title: "Global Supply", desc: "Achieved 99.8% yield rate and launched global enterprise distribution." },
];

const team = [
  {
    name: "Dr. Sarah Lin",
    role: "Chief Executive Officer",
    image: "https://images.unsplash.com/photo-1581092570490-cc40829efaae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBlbmdpbmVlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc4MDE0MDU3OHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    name: "Dr. Marcus Vance",
    role: "Chief Technology Officer",
    image: "https://images.unsplash.com/photo-1570470836811-78ef04bb23d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZW5naW5lZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODAxNDA1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    name: "Elena Rostova",
    role: "VP of Quantum Architecture",
    image: "https://images.unsplash.com/photo-1581092570490-cc40829efaae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBlbmdpbmVlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc4MDE0MDU3OHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    name: "James Chen",
    role: "Head of Manufacturing",
    image: "https://images.unsplash.com/photo-1570470836811-78ef04bb23d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZW5naW5lZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3ODAxNDA1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

export function About() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Mission */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-orbitron font-bold mb-8"
          >
            Engineering the <span className="text-accent-violet">Impossible</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-text-muted leading-relaxed"
          >
            At Silico Feller, we believe the next leap in human progress requires a fundamental shift in computing architecture. We are dedicated to building the most reliable, scalable, and powerful quantum processors on the planet, bridging the gap between theoretical physics and industrial application.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="mb-24">
          <h2 className="text-3xl font-orbitron font-bold text-center mb-16">Our Trajectory</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-6 left-0 right-0 h-0.5 bg-glass-border -z-10" />
            {timeline.map((item, i) => (
              <motion.div 
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="w-12 h-12 rounded-full bg-bg-secondary border-2 border-accent-cyan flex items-center justify-center text-accent-cyan font-bold mb-6 mx-auto md:mx-0 shadow-lg shadow-accent-cyan/20">
                  <div className="w-3 h-3 rounded-full bg-accent-cyan" />
                </div>
                <div className="text-center md:text-left">
                  <div className="text-2xl font-orbitron font-bold text-text-primary mb-2">{item.year}</div>
                  <h3 className="text-lg font-medium text-accent-cyan mb-3">{item.title}</h3>
                  <p className="text-text-muted text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-24">
          <h2 className="text-3xl font-orbitron font-bold text-center mb-16">Leadership</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div 
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-bg-secondary rounded-xl overflow-hidden border border-glass-border text-center group"
              >
                <div className="h-64 overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-orbitron font-bold mb-1">{member.name}</h3>
                  <p className="text-accent-violet text-sm font-medium">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Partners/Certifications */}
        <div className="py-12 border-t border-glass-border">
          <p className="text-center text-sm font-medium text-text-muted mb-8 uppercase tracking-widest">Certified & Compliant</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
            {['ISO 9001:2015', 'ISO 27001', 'QED-C Member', 'IEEE Quantum', 'NIST Standard'].map(cert => (
              <div key={cert} className="text-xl font-orbitron font-bold">
                {cert}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
