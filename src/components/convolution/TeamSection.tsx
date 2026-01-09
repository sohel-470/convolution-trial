import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Linkedin, Twitter, Github } from 'lucide-react';

const team = [
  {
    name: 'Arjun Sharma',
    role: 'Fest Coordinator',
    image: 'AS',
    color: 'primary',
  },
  {
    name: 'Priya Mukherjee',
    role: 'Technical Head',
    image: 'PM',
    color: 'secondary',
  },
  {
    name: 'Rahul Das',
    role: 'Events Head',
    image: 'RD',
    color: 'accent',
  },
  {
    name: 'Sneha Ghosh',
    role: 'Marketing Lead',
    image: 'SG',
    color: 'purple',
  },
  {
    name: 'Vikram Roy',
    role: 'Sponsorship Lead',
    image: 'VR',
    color: 'primary',
  },
  {
    name: 'Ananya Sen',
    role: 'Design Lead',
    image: 'AS',
    color: 'secondary',
  },
];

const TeamSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="team" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold mb-4">
            THE <span className="text-primary text-glow-cyan">TEAM</span>
          </h2>
          <p className="font-rajdhani text-xl text-muted-foreground max-w-2xl mx-auto">
            The minds behind Convolution
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto mt-4" />
        </motion.div>

        {/* Team grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Hexagon card */}
              <div className="glass rounded-2xl p-6 text-center relative overflow-hidden">
                {/* Glow effect on hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at 50% 30%, ${
                      member.color === 'primary' ? 'hsl(180 100% 50% / 0.15)' :
                      member.color === 'secondary' ? 'hsl(300 100% 50% / 0.15)' :
                      member.color === 'accent' ? 'hsl(120 100% 55% / 0.15)' :
                      'hsl(280 100% 50% / 0.15)'
                    }, transparent 70%)`
                  }}
                />

                {/* Avatar */}
                <motion.div
                  className={`w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl font-orbitron font-bold relative ${
                    member.color === 'primary' ? 'bg-primary/20 text-primary neon-border-cyan' :
                    member.color === 'secondary' ? 'bg-secondary/20 text-secondary neon-border-magenta' :
                    member.color === 'accent' ? 'bg-accent/20 text-accent neon-border-green' :
                    'bg-purple/20 text-purple'
                  }`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {member.image}
                  
                  {/* Glitch effect on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
                    animate={{
                      clipPath: [
                        'inset(0 0 0 0)',
                        'inset(40% 0 0 0)',
                        'inset(0 0 40% 0)',
                        'inset(0 0 0 0)',
                      ],
                    }}
                    transition={{ duration: 0.3, repeat: Infinity }}
                    style={{
                      background: member.color === 'primary' ? 'hsl(180 100% 50% / 0.3)' :
                        member.color === 'secondary' ? 'hsl(300 100% 50% / 0.3)' :
                        member.color === 'accent' ? 'hsl(120 100% 55% / 0.3)' :
                        'hsl(280 100% 50% / 0.3)'
                    }}
                  />
                </motion.div>

                {/* Info */}
                <h3 className="font-orbitron text-lg font-semibold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className={`font-rajdhani font-medium mb-4 ${
                  member.color === 'primary' ? 'text-primary' :
                  member.color === 'secondary' ? 'text-secondary' :
                  member.color === 'accent' ? 'text-accent' :
                  'text-purple'
                }`}>
                  {member.role}
                </p>

                {/* Social links */}
                <div className="flex justify-center gap-4">
                  {[Linkedin, Twitter, Github].map((Icon, i) => (
                    <motion.a
                      key={i}
                      href="#"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      whileHover={{ scale: 1.2, y: -2 }}
                    >
                      <Icon size={18} />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Border glow on hover */}
              <motion.div
                className={`absolute inset-0 rounded-2xl pointer-events-none border-2 opacity-0 group-hover:opacity-100 transition-opacity ${
                  member.color === 'primary' ? 'border-primary' :
                  member.color === 'secondary' ? 'border-secondary' :
                  member.color === 'accent' ? 'border-accent' :
                  'border-purple'
                }`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
