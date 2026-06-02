import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Github, Code2, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  const socials = [
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/vamshi-krishna-adapala-8b2b352b7/' },
    { icon: Github, label: 'GitHub', href: 'https://github.com/vamshikrishna-bot' },
    { icon: Code2, label: 'LeetCode', href: 'https://leetcode.com/u/vamshikrishna143/' },
  ];

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="tech-label text-primary mb-4 inline-block">Contact</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tighter text-foreground">
              Let's Work Together
            </h2>
            <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
              I'm currently open to opportunities in AI/ML research, robotics engineering,
              and collaborative projects. Feel free to reach out.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Icon size={18} strokeWidth={1.5} />
                {label}
              </a>
            ))}
          </motion.div>

          <motion.a
            href="mailto:vamshikrishna@example.com"
            className="btn-primary inline-flex"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Mail size={18} strokeWidth={1.5} />
            Get in Touch
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
