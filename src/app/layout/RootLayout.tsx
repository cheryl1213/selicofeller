import { Outlet, Link, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { Menu, X, Cpu } from "lucide-react";
import { cn } from "../lib/utils";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Products", path: "/products" },
    { name: "Pricing", path: "/pricing" },
    { name: "Blog", path: "/blog" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-bg-primary/80 backdrop-blur-md border-b border-glass-border py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <Cpu className="text-accent-cyan w-8 h-8 group-hover:rotate-12 transition-transform" />
            <span className="font-orbitron font-bold text-xl tracking-wider text-text-primary">
              SILICO<span className="text-accent-cyan">FELLER</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-accent-cyan",
                  location.pathname === link.path
                    ? "text-accent-cyan"
                    : "text-text-muted"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="px-5 py-2 text-sm font-medium text-white bg-accent-cyan hover:bg-accent-cyan/90 transition-all rounded shadow-lg shadow-accent-cyan/30"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-bg-secondary/95 backdrop-blur-md border-b border-glass-border p-6 flex flex-col gap-4 md:hidden shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-medium py-2 border-b border-glass-border/30",
                  location.pathname === link.path
                    ? "text-accent-cyan"
                    : "text-text-primary"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 text-center px-5 py-3 text-base font-medium text-white bg-accent-cyan rounded shadow-lg shadow-accent-cyan/30"
            >
              Get Quote
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-glass-border pt-16 pb-8">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Cpu className="text-accent-cyan w-6 h-6" />
              <span className="font-orbitron font-bold text-xl tracking-wider text-text-primary">
                SILICO<span className="text-accent-cyan">FELLER</span>
              </span>
            </Link>
            <p className="text-text-muted max-w-sm mb-6">
              The Architecture of Tomorrow's Computing. We design, manufacture, and supply premium quantum chips for enterprise applications.
            </p>
          </div>
          
          <div>
            <h4 className="text-text-primary font-orbitron font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 flex flex-col">
              {['Products', 'Pricing', 'Blog', 'About', 'Contact'].map((item) => (
                <Link key={item} to={`/${item.toLowerCase()}`} className="text-text-muted hover:text-accent-cyan transition-colors w-fit">
                  {item}
                </Link>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-text-primary font-orbitron font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 flex flex-col">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <Link key={item} to="#" className="text-text-muted hover:text-accent-cyan transition-colors w-fit">
                  {item}
                </Link>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-glass-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm text-center md:text-left">
            © {new Date().getFullYear()} Silico Feller. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary font-sans selection:bg-accent-cyan/20 selection:text-accent-cyan overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
