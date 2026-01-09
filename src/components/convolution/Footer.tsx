import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Events', href: '#events' },
    { label: 'Timeline', href: '#timeline' },
  ];

  const resourceLinks = [
    { label: 'Sponsors', href: '#sponsors' },
    { label: 'Team', href: '#team' },
    { label: 'Contact', href: '#contact' },
    { label: 'FAQs', href: '#' },
  ];

  return (
    <footer className="relative py-16 overflow-hidden border-t border-border/30">
      {/* Grid background */}
      <div className="absolute inset-0 grid-pattern opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#hero" className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 border-2 border-primary rounded-lg flex items-center justify-center neon-border-cyan">
                <span className="font-orbitron font-bold text-primary text-xl">C</span>
              </div>
              <span className="font-orbitron font-bold text-2xl text-glow-cyan">
                CONVOLUTION
              </span>
            </a>
            <p className="font-rajdhani text-muted-foreground mb-4 max-w-sm">
              Jadavpur University's premier technical symposium. Where innovation meets 
              excellence and the future of technology takes shape.
            </p>
            <div className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
              <span>March 15-17, 2026</span>
              <span className="text-primary">|</span>
              <span>Kolkata, India</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-orbitron text-sm font-semibold text-primary mb-4">
              QUICK LINKS
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-rajdhani text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-orbitron text-sm font-semibold text-secondary mb-4">
              RESOURCES
            </h4>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-rajdhani text-muted-foreground hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/30 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-rajdhani text-sm text-muted-foreground text-center sm:text-left">
            © 2026 Convolution - Jadavpur University. All rights reserved.
          </p>
          <motion.p
            className="font-rajdhani text-sm text-muted-foreground flex items-center gap-1"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Made with <Heart size={14} className="text-secondary" /> by Team Convolution
          </motion.p>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 w-32 h-32 border-l border-b border-primary/20" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r border-b border-secondary/20" />
      </div>
    </footer>
  );
};

export default Footer;
