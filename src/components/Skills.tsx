import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface Skill {
  name: string;
  level: number;
  theme: 'primary' | 'accent';
}

const skills: Skill[] = [
  { name: 'Python', level: 90, theme: 'primary' },
  { name: 'Machine Learning', level: 85, theme: 'primary' },
  { name: 'Deep Learning', level: 80, theme: 'primary' },
  { name: 'SQL', level: 85, theme: 'primary' },
  { name: 'Data Analysis', level: 88, theme: 'primary' },
  { name: 'Robotics & Automation', level: 82, theme: 'accent' },
  { name: 'IoT & Hardware', level: 78, theme: 'accent' },
  { name: 'NLP', level: 75, theme: 'primary' },
];

const SkillBar: React.FC<{ skill: Skill; index: number }> = ({ skill, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -50px 0px' });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{skill.name}</span>
        <motion.span
          className="tech-label text-muted-foreground tabular-nums"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: index * 0.1 + 0.5 }}
        >
          {skill.level}%
        </motion.span>
      </div>
      <div className="skill-bar-bg">
        <motion.div
          className={skill.theme === 'primary' ? 'skill-bar-fill-primary' : 'skill-bar-fill-accent'}
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ delay: index * 0.1, duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="tech-label text-primary mb-4 inline-block">Technical Skills</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tighter text-foreground">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground">
            Proficient in AI/ML frameworks, programming languages, and hardware engineering tools.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-6">
          {skills.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
