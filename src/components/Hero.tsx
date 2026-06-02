import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Code, Terminal } from 'lucide-react';

const floatingIcons = [
  { Icon: Brain, label: 'AI', x: '10%', y: '20%', delay: 0 },
  { Icon: Cpu, label: 'ML', x: '80%', y: '15%', delay: 1 },
  { Icon: Database, label: 'Data', x: '70%', y: '70%', delay: 2 },
  { Icon: Code, label: 'Python', x: '15%', y: '75%', delay: 0.5 },
  { Icon: Terminal, label: 'Dev', x: '85%', y: '45%', delay: 1.5 },
];

const roles = [
  'Artificial Intelligence',
  'Machine Learning',
  'Deep Learning',
  'GenAI',
  'Frontend Developer',
  'Data Science',
];

const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 1500);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 50);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" className="min-h-screen pt-32 pb-16 flex flex-col justify-center relative overflow-hidden">
      <div className="container mx-auto px-6 z-10">
        <motion.div
          className="max-w-4xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className="tech-label text-primary mb-6 inline-block">
            Portfolio
          </span>

          <motion.p
            className="text-xl md:text-2xl text-muted-foreground mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Hello I'm
          </motion.p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tighter mb-4 text-foreground">
            Vamshi Krishna Adapala
          </h1>

          <motion.p
            className="text-lg md:text-2xl text-muted-foreground mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            And I'm good at{' '}
            <span className="text-primary font-semibold">
              {displayText}
              <span className="inline-block w-[2px] h-[1em] bg-primary ml-0.5 align-middle animate-pulse" />
            </span>
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5 }}
          >
            <a href="#projects" className="btn-primary">
              View My Work
            </a>
            <a href="#about" className="btn-ghost">
              About Me
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating tech icons */}
      {floatingIcons.map(({ Icon, label, x, y, delay }, i) => (
        <div
          key={i}
          className="float-icon absolute hidden md:flex flex-col items-center gap-1"
          style={{ left: x, top: y, animationDelay: `${delay}s` }}
        >
          <div className="p-3 rounded-2xl bg-secondary/50 border border-border text-muted-foreground hover:text-primary transition-colors duration-300">
            <Icon size={24} strokeWidth={1.5} />
          </div>
          <span className="tech-label text-muted-foreground/50 text-[10px]">{label}</span>
        </div>
      ))}

      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
    </section>
  );
};

export default Hero;
