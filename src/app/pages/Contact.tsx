import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  company: z.string().min(2, "Company name is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Form submitted:", data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-orbitron font-bold mb-6">Initiate Connection</h1>
          <p className="text-text-muted text-lg">
            Ready to integrate quantum architecture into your infrastructure? Our engineering and sales teams are standing by.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 max-w-6xl mx-auto">
          
          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 bg-bg-secondary p-8 md:p-10 rounded-2xl border border-glass-border relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/5 rounded-full blur-3xl -z-10" />
            
            <h2 className="text-2xl font-orbitron font-bold mb-8">Request a Quote</h2>
            
            {isSuccess && (
              <div className="mb-8 p-4 bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan rounded flex items-center gap-3">
                <Send className="w-5 h-5" />
                Your message has been transmitted successfully. We will respond within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted block">Full Name</label>
                  <input 
                    {...register("name")}
                    className={cn(
                      "w-full bg-bg-primary border rounded px-4 py-3 text-text-primary focus:outline-none focus:ring-1 transition-colors",
                      errors.name ? "border-red-500/50 focus:ring-red-500" : "border-glass-border focus:border-accent-cyan focus:ring-accent-cyan"
                    )}
                    placeholder="Dr. Alan Turing"
                  />
                  {errors.name && <p className="text-red-400 text-xs">{errors.name.message}</p>}
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted block">Work Email</label>
                  <input 
                    {...register("email")}
                    className={cn(
                      "w-full bg-bg-primary border rounded px-4 py-3 text-text-primary focus:outline-none focus:ring-1 transition-colors",
                      errors.email ? "border-red-500/50 focus:ring-red-500" : "border-glass-border focus:border-accent-cyan focus:ring-accent-cyan"
                    )}
                    placeholder="alan@institute.edu"
                  />
                  {errors.email && <p className="text-red-400 text-xs">{errors.email.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted block">Company / Institution</label>
                <input 
                  {...register("company")}
                  className={cn(
                    "w-full bg-bg-primary border rounded px-4 py-3 text-text-primary focus:outline-none focus:ring-1 transition-colors",
                    errors.company ? "border-red-500/50 focus:ring-red-500" : "border-glass-border focus:border-accent-cyan focus:ring-accent-cyan"
                  )}
                  placeholder="Nexus Research Labs"
                />
                {errors.company && <p className="text-red-400 text-xs">{errors.company.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted block">Project Requirements</label>
                <textarea 
                  {...register("message")}
                  rows={5}
                  className={cn(
                    "w-full bg-bg-primary border rounded px-4 py-3 text-text-primary focus:outline-none focus:ring-1 transition-colors resize-none",
                    errors.message ? "border-red-500/50 focus:ring-red-500" : "border-glass-border focus:border-accent-cyan focus:ring-accent-cyan"
                  )}
                  placeholder="Describe your use case, required qubit count, and deployment timeline..."
                />
                {errors.message && <p className="text-red-400 text-xs">{errors.message.message}</p>}
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-accent-cyan text-white font-bold rounded flex items-center justify-center gap-2 hover:bg-accent-cyan/90 transition-all shadow-lg shadow-accent-cyan/30 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Transmitting..." : "Send Request"} <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>

          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 flex flex-col justify-between"
          >
            <div className="space-y-10 mb-12">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded bg-glass-bg border border-glass-border flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-accent-cyan" />
                </div>
                <div>
                  <h3 className="text-lg font-orbitron font-bold mb-2">Global Headquarters</h3>
                  <p className="text-text-muted">
                    Level 42, Quantum Tower<br />
                    100 Innovation Drive<br />
                    Silicon Valley, CA 94025
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded bg-glass-bg border border-glass-border flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-accent-violet" />
                </div>
                <div>
                  <h3 className="text-lg font-orbitron font-bold mb-2">Direct Line</h3>
                  <p className="text-text-muted">+1 (800) QTM-CHIP</p>
                  <p className="text-sm text-text-muted/70 mt-1">Available 24/7 for Enterprise Clients</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded bg-glass-bg border border-glass-border flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-accent-cyan" />
                </div>
                <div>
                  <h3 className="text-lg font-orbitron font-bold mb-2">Secure Comms</h3>
                  <p className="text-text-muted">enterprise@silicofeller.com</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 bg-bg-secondary border border-glass-border rounded-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,224,0.1)_0%,transparent_70%)] group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1592659762303-90081d34b277?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXJjdWl0JTIwYm9hcmQlMjBtYWNyb3xlbnwxfHx8fDE3ODAxMDcxMTl8MA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="px-4 py-2 bg-bg-primary/80 backdrop-blur-md rounded border border-glass-border text-sm font-orbitron text-accent-cyan flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent-cyan animate-ping" />
                  Facility Location
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
