import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Code, Database, Cog, Zap } from 'lucide-react';
import profileImg from '@/assets/profile.jpg';

const About: React.FC = () => {
  const expertise = [
    { icon: Brain, label: 'Artificial Intelligence' },
    { icon: Cpu, label: 'Machine Learning' },
    { icon: Zap, label: 'GenAI' },
    { icon: Code, label: 'Python Development' },
    { icon: Database, label: 'SQL & Databases' },
    { icon: Cog, label: 'Robotics & Automation' },
    { icon: Zap, label: 'Deep Learning' },
  ];

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="relative max-w-[320px] mx-auto">
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full z-0 animate-pulse" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/10 rounded-full z-0 animate-pulse" />
              <div className="relative z-10 rounded-full overflow-hidden w-full aspect-square bg-secondary border-2 border-primary/20 shadow-[0_0_40px_-10px_hsl(var(--primary)/0.3)]">
                <img
                  src={profileImg}
                  alt="Vamshi Krishna Adapala"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
          >
            <span className="tech-label text-primary mb-4 inline-block">About Me</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tighter text-foreground">
              Passionate about engineering intelligent systems
            </h2>
            <div className="space-y-4 text-muted-foreground mb-8">
              <p>
                I'm Vamshi Krishna Adapala, an AI/ML developer and hardware engineer
                with a passion for building intelligent systems that solve real-world problems.
              </p>
              <p>
                My work spans from publishing IEEE research on depression prediction using
                machine learning to holding patents for innovative robotic cleaning systems.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4 text-foreground">My Expertise</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {expertise.map(({ icon: Icon, label }, i) => (
                  <motion.div
                    key={label}
                    className="flex items-center gap-2 px-4 py-3 rounded-[16px] bg-secondary border border-border text-sm font-medium text-foreground"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                  >
                    <Icon size={16} strokeWidth={1.5} className="text-primary" />
                    {label}
                  </motion.div>
                ))}
              </div>
            </div>

            <a href="#contact" className="btn-primary">
              Let's Work Together
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
