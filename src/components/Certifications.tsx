import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, ExternalLink } from 'lucide-react';

const certifications = [
  {
    name: 'TCS iON Career Edge - IT for Non-IT',
    period: 'Jun 2025 – Jul 2025',
    link: 'https://drive.google.com/file/d/1orm0UKxf4tv6gFjvLi5NUQ8ZiCuP9mYU/view?usp=sharing',
  },
  {
    name: 'Microsoft Azure AI Fundamentals',
    period: 'Aug 2025',
    link: 'https://drive.google.com/file/d/1pLZ-W3sznR3L_VYj3SHBn-YqT_R19p2M/view?usp=sharing',
  },
  {
    name: 'Oracle University - Generative AI',
    period: 'Aug 2025',
    link: 'https://drive.google.com/file/d/1mxI6wJi-TiI9Zq9pOb8gXW2i3tYLDfUf/view?usp=sharing',
  },
  {
    name: 'AWS Cloud Practitioner Essential',
    period: 'Apr 2025',
    link: 'https://drive.google.com/file/d/1QWNn575UAUTtON5HaPGRk63Pmk1oXk80/view?usp=sharing',
  },
  {
    name: 'AWS Cloud Practitioner',
    period: '2025',
    link: 'https://drive.google.com/file/d/1h8gTftTOxbgJkfzMXN-QTpJXL3Enq0Qp/view?usp=sharing',
  },
  {
    name: 'Google Play Academy',
    period: '2025',
    link: 'https://drive.google.com/file/d/1hpODbwUJCTpk-8AZ3TwO2unSpET7mxsI/view?usp=sharing',
  },
  {
    name: 'Accenture IAspire',
    period: '2025',
    link: 'https://drive.google.com/file/d/1o-FMd_d6ibzqOEytNThgM-LIJxqOQm2Q/view?usp=sharing',
  },
  {
    name: 'Infosys - SDE',
    period: '2025',
    link: 'https://drive.google.com/file/d/1Uo0NeOI7tLAEjC5caFQkJ-qvSa8u0hbl/view?usp=sharing',
  },
];

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="tech-label text-primary mb-4 inline-block">Credentials</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-foreground">Certifications</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.name}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface rounded-2xl p-5 flex items-start gap-4 hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <BadgeCheck size={20} className="text-primary" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{cert.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{cert.period}</p>
              </div>
              <ExternalLink size={14} className="text-muted-foreground group-hover:text-primary transition-colors mt-1 shrink-0" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
