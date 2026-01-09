import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Code, Shield, Bug, Brain, Trophy, Cpu } from 'lucide-react';

const events = [
  {
    id: 1,
    title: 'CodeStorm',
    description: 'Competitive programming at its finest. Solve algorithmic challenges against the clock.',
    icon: Code,
    category: 'coding',
    prize: '₹50,000',
    color: 'primary',
  },
  {
    id: 2,
    title: 'HackMatrix',
    description: '24-hour hackathon to build innovative solutions for real-world problems.',
    icon: Cpu,
    category: 'hackathon',
    prize: '₹1,00,000',
    color: 'secondary',
  },
  {
    id: 3,
    title: 'CipherHunt',
    description: 'Capture The Flag competition. Crack codes, exploit vulnerabilities, claim victory.',
    icon: Shield,
    category: 'ctf',
    prize: '₹40,000',
    color: 'accent',
  },
  {
    id: 4,
    title: 'DebugDash',
    description: 'Find and fix bugs in complex codebases. Speed and accuracy win the race.',
    icon: Bug,
    category: 'debugging',
    prize: '₹30,000',
    color: 'purple',
  },
  {
    id: 5,
    title: 'TechQuiz',
    description: 'Test your technical knowledge across domains in this high-stakes quiz battle.',
    icon: Brain,
    category: 'quiz',
    prize: '₹25,000',
    color: 'primary',
  },
  {
    id: 6,
    title: 'AlgoRoyale',
    description: 'Battle royale style coding competition. Last coder standing wins it all.',
    icon: Trophy,
    category: 'coding',
    prize: '₹75,000',
    color: 'secondary',
  },
];

const categories = ['all', 'coding', 'hackathon', 'ctf', 'debugging', 'quiz'];

const EventsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredEvents = activeCategory === 'all' 
    ? events 
    : events.filter(e => e.category === activeCategory);

  return (
    <section id="events" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 circuit-pattern opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold mb-4 text-glow-magenta">
            <span className="text-secondary">EVENTS</span>
          </h2>
          <p className="font-rajdhani text-xl text-muted-foreground max-w-2xl mx-auto">
            Compete in cutting-edge technical challenges and prove your prowess
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-secondary via-primary to-accent mx-auto mt-4" />
        </motion.div>

        {/* Category filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full font-rajdhani font-semibold text-sm uppercase transition-all ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground neon-border-cyan'
                  : 'glass text-foreground/70 hover:text-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Events grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              className="glass rounded-2xl overflow-hidden group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Card header */}
              <div className={`p-6 relative overflow-hidden ${
                event.color === 'primary' ? 'bg-primary/10' :
                event.color === 'secondary' ? 'bg-secondary/10' :
                event.color === 'accent' ? 'bg-accent/10' :
                'bg-purple/10'
              }`}>
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${
                      event.color === 'primary' ? 'hsl(180 100% 50% / 0.2)' :
                      event.color === 'secondary' ? 'hsl(300 100% 50% / 0.2)' :
                      event.color === 'accent' ? 'hsl(120 100% 55% / 0.2)' :
                      'hsl(280 100% 50% / 0.2)'
                    }, transparent 70%)`
                  }}
                />
                <event.icon className={`w-12 h-12 ${
                  event.color === 'primary' ? 'text-primary' :
                  event.color === 'secondary' ? 'text-secondary' :
                  event.color === 'accent' ? 'text-accent' :
                  'text-purple'
                }`} />
              </div>

              {/* Card content */}
              <div className="p-6">
                <h3 className={`font-orbitron text-xl font-bold mb-2 ${
                  event.color === 'primary' ? 'text-primary' :
                  event.color === 'secondary' ? 'text-secondary' :
                  event.color === 'accent' ? 'text-accent' :
                  'text-purple'
                }`}>
                  {event.title}
                </h3>
                <p className="font-rajdhani text-muted-foreground mb-4">
                  {event.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-foreground/60 uppercase">
                    {event.category}
                  </span>
                  <span className={`font-orbitron font-bold ${
                    event.color === 'primary' ? 'text-primary text-glow-cyan' :
                    event.color === 'secondary' ? 'text-secondary text-glow-magenta' :
                    event.color === 'accent' ? 'text-accent text-glow-green' :
                    'text-purple'
                  }`}>
                    {event.prize}
                  </span>
                </div>
              </div>

              {/* Hover effect border */}
              <motion.div
                className={`absolute inset-0 pointer-events-none border-2 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity ${
                  event.color === 'primary' ? 'border-primary' :
                  event.color === 'secondary' ? 'border-secondary' :
                  event.color === 'accent' ? 'border-accent' :
                  'border-purple'
                }`}
              />
            </motion.div>
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          <motion.button
            className="px-8 py-3 border border-primary text-primary font-orbitron font-semibold rounded-md hover:bg-primary hover:text-primary-foreground transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            VIEW ALL EVENTS
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default EventsSection;
