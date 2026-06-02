import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, FileText, Play } from 'lucide-react';
import projectDepression from '@/assets/project-depression.jpg';
import projectOilCleaner from '@/assets/project-oil-cleaner.jpg';
import projectEmotion from '@/assets/project-emotion.jpg';
import projectAssistant from '@/assets/project-assistant.jpg';

interface ProjectButton {
  label: string;
  href: string;
  icon: React.ReactNode;
  variant: 'primary' | 'accent' | 'ghost';
}

interface Project {
  title: string;
  description: string;
  tags: string[];
  buttons: ProjectButton[];
  theme: 'primary' | 'accent';
  image: string;
}

const projects: Project[] = [
  {
    title: 'Depression Prediction using Machine Learning',
    description: 'IEEE published research on predicting depression using machine learning models. Combines NLP, data analysis, and deep learning for mental health assessment.',
    tags: ['Machine Learning', 'IEEE Research', 'Python', 'NLP', 'Deep Learning'],
    theme: 'primary',
    image: projectDepression,
    buttons: [
      { label: 'GitHub', href: 'https://github.com/vamshikrishna-bot/DEPRESSION_PREDICTION-IEEE-', icon: <Github size={16} strokeWidth={1.5} />, variant: 'primary' },
      { label: 'Research Paper', href: 'https://ieeexplore.ieee.org/document/11089777', icon: <FileText size={16} strokeWidth={1.5} />, variant: 'ghost' },
      { label: 'Certificate', href: 'https://drive.google.com/file/d/1k1TM8gbtcYAL7Zxp9BiVGL24BhhIOPuR/view?usp=sharing', icon: <FileText size={16} strokeWidth={1.5} />, variant: 'ghost' },
    ],
  },
  {
    title: 'Smart Oil Stain Cleaner',
    description: 'Patent-holding robotic system for automated oil stain cleaning. Combines mechanical engineering, automation, and IoT for industrial cleaning solutions.',
    tags: ['Robotics', 'Patent', 'Automation', 'IoT', 'Hardware'],
    theme: 'accent',
    image: projectOilCleaner,
    buttons: [
      { label: 'Live Demo', href: 'https://drive.google.com/file/d/1lxCj9l1UXFPT0N9kZSQnEB6IEOBZnehi/view?usp=sharing', icon: <Play size={16} strokeWidth={1.5} />, variant: 'accent' },
      { label: 'Patent', href: 'https://drive.google.com/file/d/1RcSOsXDtnqCIn4B5DXyin-DDr25mXmvO/view?usp=sharing', icon: <ExternalLink size={16} strokeWidth={1.5} />, variant: 'ghost' },
    ],
  },
  {
    title: 'Multi Modal Emotion Detection',
    description: 'Deep Learning Based Multimodal Emotion Recognition using CNN, LSTM, and Vision Transformer (ViT). Achieved 90% accuracy after data balancing and multimodal fusion.',
    tags: ['Deep Learning', 'Python', 'CNN', 'LSTM', 'ViT', 'TensorFlow'],
    theme: 'primary',
    image: projectEmotion,
    buttons: [
      { label: 'GitHub', href: 'https://github.com/vamshikrishna-bot', icon: <Github size={16} strokeWidth={1.5} />, variant: 'primary' },
      { label: 'Certificate', href: 'https://drive.google.com/file/d/10fReNTzcOjkTB5PYVwuhpHsiiKUpH0aO/view?usp=sharing', icon: <FileText size={16} strokeWidth={1.5} />, variant: 'ghost' },
    ],
  },
  {
    title: 'AI Virtual Desktop Assistant',
    description: 'Developed a voice-controlled AI Desktop Assistant that automates daily computer tasks using voice commands with wake word activation.',
    tags: ['Python', 'SpeechRecognition', 'pyttsx3', 'Web Automation', 'OS Automation'],
    theme: 'accent',
    image: projectAssistant,
    buttons: [
      { label: 'GitHub', href: 'https://github.com/vamshikrishna-bot', icon: <Github size={16} strokeWidth={1.5} />, variant: 'accent' },
    ],
  },
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="tech-label text-primary mb-4 inline-block">My Work</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tighter text-foreground">
            Selected Projects
          </h2>
          <p className="text-muted-foreground">
            Research publications and patented innovations spanning AI, Machine Learning, and Robotics.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="card-surface overflow-hidden flex flex-col group"
              initial={{ opacity: 0, y: 40, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6, ease: 'easeOut' }}
              whileHover={{
                y: -10,
                rotateX: -2,
                rotateY: index % 2 === 0 ? 3 : -3,
                scale: 1.02,
                boxShadow: project.theme === 'primary'
                  ? '0 25px 50px -12px hsl(199, 89%, 48%, 0.25)'
                  : '0 25px 50px -12px hsl(142, 71%, 45%, 0.25)',
                transition: { duration: 0.3, ease: 'easeOut' }
              }}
              style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
            >
              {/* Animated image thumbnail */}
              <div className="relative aspect-video overflow-hidden rounded-t-[24px]">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                />
                {/* Animated gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${
                  project.theme === 'primary'
                    ? 'from-card via-card/60 to-transparent'
                    : 'from-card via-card/60 to-transparent'
                }`} />
                {/* Glow pulse overlay */}
                <motion.div
                  className={`absolute inset-0 ${
                    project.theme === 'primary' ? 'bg-primary/10' : 'bg-accent/10'
                  }`}
                  animate={{ opacity: [0, 0.3, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Hover shimmer */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%]" style={{ transition: 'transform 1s ease, opacity 0.7s ease' }} />
                {/* Project title overlay */}
                <motion.div
                  className="absolute bottom-4 left-6 right-6"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.4, duration: 0.5 }}
                >
                  <h3 className="text-lg font-bold text-foreground drop-shadow-lg">
                    {project.title}
                  </h3>
                </motion.div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <motion.span
                      key={tag}
                      className="tech-label px-3 py-1 bg-secondary rounded-full text-muted-foreground text-[10px]"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + i * 0.05, duration: 0.3 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-3">
                  {project.buttons.map((btn) => (
                    <a
                      key={btn.label}
                      href={btn.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        btn.variant === 'primary' ? 'btn-primary' :
                        btn.variant === 'accent' ? 'btn-accent' :
                        'btn-ghost'
                      }
                    >
                      {btn.icon}
                      {btn.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
