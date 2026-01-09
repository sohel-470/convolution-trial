import { motion } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  className?: string;
}

const GlitchText = ({ text, className = '' }: GlitchTextProps) => {
  return (
    <motion.div
      className={`relative inline-block ${className}`}
      whileHover="glitch"
    >
      {/* Main text */}
      <span className="relative z-10">{text}</span>
      
      {/* Glitch layers */}
      <motion.span
        className="absolute top-0 left-0 text-neon-cyan opacity-80"
        style={{ clipPath: 'inset(40% 0 0 0)' }}
        variants={{
          glitch: {
            x: [-2, 2, -2, 0],
            transition: { duration: 0.2, repeat: Infinity },
          },
        }}
        aria-hidden
      >
        {text}
      </motion.span>
      
      <motion.span
        className="absolute top-0 left-0 text-neon-magenta opacity-80"
        style={{ clipPath: 'inset(0 0 60% 0)' }}
        variants={{
          glitch: {
            x: [2, -2, 2, 0],
            transition: { duration: 0.2, repeat: Infinity },
          },
        }}
        aria-hidden
      >
        {text}
      </motion.span>
    </motion.div>
  );
};

export default GlitchText;
