import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const timeline = [
  {
    day: 'Day 1',
    date: 'March 15, 2026',
    events: [
      { time: '09:00 AM', title: 'Inauguration Ceremony', description: 'Grand opening with chief guest' },
      { time: '11:00 AM', title: 'CodeStorm Round 1', description: 'Preliminary coding round' },
      { time: '02:00 PM', title: 'HackMatrix Kickoff', description: '24-hour hackathon begins' },
      { time: '04:00 PM', title: 'TechQuiz Prelims', description: 'Online quiz elimination' },
    ],
  },
  {
    day: 'Day 2',
    date: 'March 16, 2026',
    events: [
      { time: '09:00 AM', title: 'CipherHunt Begins', description: 'CTF competition starts' },
      { time: '12:00 PM', title: 'CodeStorm Finals', description: 'Top coders battle it out' },
      { time: '02:00 PM', title: 'HackMatrix Continues', description: 'Mentoring sessions' },
      { time: '06:00 PM', title: 'DebugDash', description: 'Live debugging competition' },
    ],
  },
  {
    day: 'Day 3',
    date: 'March 17, 2026',
    events: [
      { time: '09:00 AM', title: 'AlgoRoyale', description: 'Battle royale coding finale' },
      { time: '12:00 PM', title: 'HackMatrix Demos', description: 'Project presentations' },
      { time: '03:00 PM', title: 'TechQuiz Finals', description: 'Live quiz showdown' },
      { time: '06:00 PM', title: 'Prize Ceremony', description: 'Awards and closing' },
    ],
  },
];

const TimelineSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="timeline" className="relative py-24 overflow-hidden">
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
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold mb-4 text-glow-green">
            EVENT <span className="text-accent">TIMELINE</span>
          </h2>
          <p className="font-rajdhani text-xl text-muted-foreground max-w-2xl mx-auto">
            Three days of non-stop technical excitement
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-accent via-primary to-secondary mx-auto mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent hidden lg:block" />

          {timeline.map((day, dayIndex) => (
            <motion.div
              key={day.day}
              className="mb-16 last:mb-0"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: dayIndex * 0.2 }}
            >
              {/* Day header */}
              <div className="text-center mb-8 relative">
                <motion.div
                  className="inline-block glass px-8 py-4 rounded-2xl neon-border-cyan"
                  whileHover={{ scale: 1.05 }}
                >
                  <h3 className="font-orbitron text-2xl font-bold text-primary">
                    {day.day}
                  </h3>
                  <p className="font-mono text-sm text-muted-foreground">
                    {day.date}
                  </p>
                </motion.div>
              </div>

              {/* Day events */}
              <div className="grid lg:grid-cols-2 gap-6">
                {day.events.map((event, eventIndex) => (
                  <motion.div
                    key={event.title}
                    className={`glass p-6 rounded-xl group hover:scale-[1.02] transition-transform ${
                      eventIndex % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:pl-12'
                    }`}
                    initial={{ opacity: 0, x: eventIndex % 2 === 0 ? -30 : 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: dayIndex * 0.2 + eventIndex * 0.1 }}
                    whileHover={{
                      boxShadow: '0 0 20px hsl(180 100% 50% / 0.3)',
                    }}
                  >
                    {/* Timeline dot */}
                    <div className={`hidden lg:block absolute top-1/2 -translate-y-1/2 ${
                      eventIndex % 2 === 0 ? 'right-0 translate-x-[calc(50%+0.75rem)]' : 'left-0 -translate-x-[calc(50%+0.75rem)]'
                    }`}>
                      <div className="w-4 h-4 rounded-full bg-primary neon-border-cyan" />
                    </div>

                    <div className="font-mono text-sm text-primary mb-2">
                      {event.time}
                    </div>
                    <h4 className="font-orbitron text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {event.title}
                    </h4>
                    <p className="font-rajdhani text-muted-foreground">
                      {event.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
