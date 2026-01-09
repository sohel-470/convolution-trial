import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const sponsors = {
  platinum: [
    { name: 'TechCorp', logo: 'TC' },
    { name: 'InnovateLabs', logo: 'IL' },
  ],
  gold: [
    { name: 'CodeBase', logo: 'CB' },
    { name: 'DataFlow', logo: 'DF' },
    { name: 'CloudNine', logo: 'C9' },
  ],
  silver: [
    { name: 'DevHub', logo: 'DH' },
    { name: 'ByteWorks', logo: 'BW' },
    { name: 'NetSphere', logo: 'NS' },
    { name: 'QuantumBit', logo: 'QB' },
  ],
};

const SponsorsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="sponsors" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 circuit-pattern opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold mb-4">
            OUR <span className="text-secondary text-glow-magenta">SPONSORS</span>
          </h2>
          <p className="font-rajdhani text-xl text-muted-foreground max-w-2xl mx-auto">
            Powered by industry leaders
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-secondary via-primary to-accent mx-auto mt-4" />
        </motion.div>

        {/* Platinum sponsors */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="font-orbitron text-xl font-semibold text-center mb-6 text-foreground/60">
            PLATINUM
          </h3>
          <div className="flex flex-wrap justify-center gap-8">
            {sponsors.platinum.map((sponsor, index) => (
              <motion.div
                key={sponsor.name}
                className="glass p-8 rounded-2xl w-48 h-32 flex items-center justify-center group cursor-pointer"
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
                style={{
                  boxShadow: '0 0 20px hsl(300 100% 50% / 0.3)',
                  border: '2px solid hsl(300 100% 50% / 0.5)',
                }}
              >
                <span className="font-orbitron text-3xl font-bold text-secondary group-hover:text-glow-magenta transition-all">
                  {sponsor.logo}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Gold sponsors */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="font-orbitron text-lg font-semibold text-center mb-6 text-foreground/60">
            GOLD
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {sponsors.gold.map((sponsor, index) => (
              <motion.div
                key={sponsor.name}
                className="glass p-6 rounded-xl w-36 h-24 flex items-center justify-center group cursor-pointer"
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                style={{
                  boxShadow: '0 0 15px hsl(45 100% 50% / 0.3)',
                  border: '2px solid hsl(45 100% 50% / 0.5)',
                }}
              >
                <span className="font-orbitron text-2xl font-bold text-amber-400 group-hover:text-amber-300 transition-all">
                  {sponsor.logo}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Silver sponsors */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="font-orbitron text-lg font-semibold text-center mb-6 text-foreground/60">
            SILVER
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {sponsors.silver.map((sponsor, index) => (
              <motion.div
                key={sponsor.name}
                className="glass p-4 rounded-lg w-28 h-20 flex items-center justify-center group cursor-pointer"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + index * 0.1 }}
                style={{
                  boxShadow: '0 0 10px hsl(0 0% 70% / 0.3)',
                  border: '1px solid hsl(0 0% 70% / 0.5)',
                }}
              >
                <span className="font-orbitron text-lg font-bold text-gray-300 group-hover:text-white transition-all">
                  {sponsor.logo}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Become a sponsor CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          <p className="font-rajdhani text-lg text-muted-foreground mb-4">
            Want to partner with us?
          </p>
          <motion.button
            className="px-8 py-3 border border-secondary text-secondary font-orbitron font-semibold rounded-md hover:bg-secondary hover:text-secondary-foreground transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            BECOME A SPONSOR
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default SponsorsSection;
