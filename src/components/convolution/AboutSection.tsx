import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, Trophy, Calendar, Code } from 'lucide-react';

const stats = [
  { icon: Users, value: '5000+', label: 'Participants', color: 'primary' },
  { icon: Trophy, value: '₹10L+', label: 'Prize Pool', color: 'secondary' },
  { icon: Calendar, value: '3', label: 'Days', color: 'accent' },
  { icon: Code, value: '20+', label: 'Events', color: 'purple' },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold mb-4 text-glow-cyan">
            ABOUT <span className="text-primary">CONVOLUTION</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto" />
        </motion.div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass p-8 rounded-2xl neon-border-cyan">
              <p className="font-rajdhani text-lg text-foreground/90 leading-relaxed mb-6">
                <span className="text-primary font-semibold">Convolution</span> is Jadavpur University's 
                flagship technical symposium, bringing together the brightest minds in technology, 
                innovation, and problem-solving. Since its inception, it has been a platform where 
                students from across the nation converge to compete, collaborate, and create.
              </p>
              <p className="font-rajdhani text-lg text-foreground/90 leading-relaxed mb-6">
                From intense <span className="text-secondary">coding competitions</span> and 
                <span className="text-accent"> hackathons</span> to mind-bending 
                <span className="text-purple"> CTF challenges</span>, Convolution offers a diverse 
                array of events designed to test your skills and push your limits.
              </p>
              <p className="font-rajdhani text-lg text-foreground/90 leading-relaxed">
                Join us for three days of non-stop action, learning, and networking with 
                industry leaders and fellow tech enthusiasts. Are you ready to be 
                <span className="text-primary"> convoluted</span>?
              </p>
            </div>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className={`glass p-6 rounded-2xl text-center group hover:scale-105 transition-transform neon-border-${stat.color === 'primary' ? 'cyan' : stat.color === 'secondary' ? 'magenta' : 'green'}`}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <stat.icon 
                  className={`w-10 h-10 mx-auto mb-4 ${
                    stat.color === 'primary' ? 'text-primary' :
                    stat.color === 'secondary' ? 'text-secondary' :
                    stat.color === 'accent' ? 'text-accent' :
                    'text-purple'
                  }`} 
                />
                <motion.div
                  className={`font-orbitron text-3xl sm:text-4xl font-bold mb-2 ${
                    stat.color === 'primary' ? 'text-primary text-glow-cyan' :
                    stat.color === 'secondary' ? 'text-secondary text-glow-magenta' :
                    stat.color === 'accent' ? 'text-accent text-glow-green' :
                    'text-purple'
                  }`}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ type: 'spring', delay: 0.7 + index * 0.1 }}
                >
                  {stat.value}
                </motion.div>
                <div className="font-rajdhani text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
