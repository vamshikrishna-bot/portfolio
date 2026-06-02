import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, Lightbulb, ExternalLink } from 'lucide-react';

const accomplishments = [
  {
    icon: BookOpen,
    title: 'IEEE Publication',
    description: 'Research paper published in IEEE Xplore on ML & DL, cited by 2 researchers within 1 year of publication.',
    links: [
      { label: 'IEEE Author Profile', href: 'https://ieeexplore.ieee.org/author/37090208100' },
    ],
  },
  {
    icon: GraduationCap,
    title: 'Academic Excellence',
    description: 'Certificates of Achievement as Semester Topper. Maintained 9.0 GPA across 2 semesters, ranking top.',
    links: [
      { label: 'View Certificates', href: 'https://drive.google.com/file/d/1example_sru_cert/view' },
    ],
  },
  {
    icon: Lightbulb,
    title: 'Patent Publication',
    description: 'Published research patent on "Smart Oil Stain Cleaning Device" with 4+ co-inventors.',
    links: [
      { label: 'View Patent', href: 'https://drive.google.com/file/d/1lxCj9l1UXFPT0N9kZSQnEB6IEOBZnehi/view' },
    ],
  },
];

const Accomplishments: React.FC = () => {
  return (
    <section id="accomplishments" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="tech-label text-primary mb-4 inline-block">Achievements</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-foreground">Accomplishments</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {accomplishments.map((item, i) => (
            <motion.div
              key={item.title}
              className="card-surface rounded-2xl p-6 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <item.icon size={24} className="text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
              <div className="flex flex-wrap gap-2">
                {item.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    {link.label} <ExternalLink size={10} />
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Accomplishments;
