import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, ExternalLink, Award, Brain, BarChart3, Database } from 'lucide-react';

const experiences = [
  {
    company: 'Google for Developers',
    role: 'AIML Virtual Internship',
    period: 'OCT 2024 – DEC 2024',
    location: 'India Edu Program',
    certificate: 'https://drive.google.com/file/d/1wP358zlngVoNhZG4HuczJGD-hGn7oKv1/view?usp=sharing',
    icon: Brain,
    color: 'primary' as const,
    highlights: [
      'Completed 120+ hours of comprehensive AI/ML curriculum covering 15+ ML algorithms and DL frameworks.',
      'Implemented 5 hands-on projects using TensorFlow, achieving 95%+ accuracy in neural network implementations.',
      'Collaborated with 200+ global participants, ranking within top 10%.',
    ],
  },
  {
    company: 'Prodigy InfoTech',
    role: 'Machine Learning Internship',
    period: 'JUN 2024 – JUL 2024',
    location: 'Mumbai, India',
    certificate: 'https://drive.google.com/file/d/19tQdq8ctLDqSVrCU8H_XOcPYru1ajbNf/view?usp=sharing',
    icon: BarChart3,
    color: 'accent' as const,
    highlights: [
      'House Price Prediction based on Bedrooms and Bathrooms — input various features into the predictive model.',
      'Developed a machine learning–based housing price prediction model using Linear Regression.',
    ],
  },
  {
    company: 'Oasis Infobyte',
    role: 'Data Science Internship',
    period: 'AUG 2024 – SEP 2024',
    location: 'India',
    certificate: 'https://drive.google.com/file/d/1A5wcjZJ3kjbAF4LkLiWfpneZCcmKtruL/view?usp=sharing',
    icon: Database,
    color: 'primary' as const,
    highlights: [
      'Built a machine learning model to classify iris flowers into three species using the Iris Flower Dataset.',
      'Implemented classification algorithms such as Logistic Regression, Decision Tree, and KNN.',
      'Achieved high accuracy by training and testing the model on labeled flower measurements.',
      'Technologies: Python, Pandas, NumPy, Matplotlib, Scikit-learn.',
    ],
  },
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="tech-label text-primary mb-4 inline-block">Career</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-foreground">Experience</h2>
        </motion.div>

        <div className="relative">
          {/* Animated timeline line */}
          <motion.div
            className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary/20"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{ transformOrigin: 'top' }}
          />

          <div className="space-y-12">
            {experiences.map((exp, i) => {
              const Icon = exp.icon;
              return (
                <motion.div
                  key={exp.company}
                  className="relative pl-12 md:pl-20"
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.6, ease: 'easeOut' }}
                >
                  {/* Animated timeline dot */}
                  <motion.div
                    className={`absolute left-1.5 md:left-5.5 top-1 w-5 h-5 rounded-full flex items-center justify-center ${
                      exp.color === 'primary' ? 'bg-primary' : 'bg-accent'
                    } ring-4 ring-background`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 + 0.3, duration: 0.4, type: 'spring', stiffness: 300 }}
                  >
                    <Icon size={10} className="text-background" strokeWidth={2.5} />
                  </motion.div>

                  {/* Pulsing glow behind dot */}
                  <motion.div
                    className={`absolute left-1.5 md:left-5.5 top-1 w-5 h-5 rounded-full ${
                      exp.color === 'primary' ? 'bg-primary/40' : 'bg-accent/40'
                    }`}
                    animate={{ scale: [1, 2, 1], opacity: [0.4, 0, 0.4] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                  />

                  <motion.div
                    className="card-surface rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group"
                    whileHover={{
                      y: -4,
                      boxShadow: exp.color === 'primary'
                        ? '0 20px 40px -10px hsl(199, 89%, 48%, 0.2)'
                        : '0 20px 40px -10px hsl(142, 71%, 45%, 0.2)',
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Floating company icon */}
                    <motion.div
                      className={`absolute -top-3 right-6 w-12 h-12 rounded-2xl flex items-center justify-center ${
                        exp.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'
                      } border border-border backdrop-blur-md`}
                      initial={{ y: 10, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.2 + 0.5, type: 'spring' }}
                      whileHover={{ rotate: 12, scale: 1.1 }}
                    >
                      <Icon size={22} strokeWidth={1.5} />
                    </motion.div>

                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4 pr-14">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">{exp.company}</h3>
                        <p className={`font-medium ${exp.color === 'primary' ? 'text-primary' : 'text-accent'}`}>{exp.role}</p>
                      </div>
                      <div className="flex flex-col items-start md:items-end gap-1 text-sm text-muted-foreground">
                        {exp.period && <span className="flex items-center gap-1"><Calendar size={14} /> {exp.period}</span>}
                        {exp.location && <span className="flex items-center gap-1"><MapPin size={14} /> {exp.location}</span>}
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.highlights.map((h, j) => (
                        <motion.li
                          key={j}
                          className="text-sm text-muted-foreground flex gap-2"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.2 + j * 0.08 + 0.4, duration: 0.3 }}
                        >
                          <span className={`mt-1.5 shrink-0 ${exp.color === 'primary' ? 'text-primary' : 'text-accent'}`}>▸</span>
                          <span>{h}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <motion.a
                      href={exp.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-sm font-medium ${
                        exp.color === 'primary' ? 'text-primary' : 'text-accent'
                      } hover:underline`}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Award size={14} /> View Certificate <ExternalLink size={12} />
                    </motion.a>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
