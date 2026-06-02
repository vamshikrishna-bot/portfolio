import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="tech-label text-primary mb-4 inline-block">Education</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-foreground">Academic Background</h2>
        </motion.div>

        <motion.div
          className="card-surface rounded-2xl p-6 max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <GraduationCap size={24} className="text-primary" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">Bachelor of Technology in Computer Science (AIML)</h3>
              <p className="text-primary font-medium mt-1">SR University</p>
              <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar size={14} /> 2023 – 2027</span>
                <span className="flex items-center gap-1"><MapPin size={14} /> Warangal, Telangana</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
