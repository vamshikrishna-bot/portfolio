import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Github, Linkedin, FileText, Code2 } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/vamshi-krishna-adapala-8b2b352b7/', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/vamshikrishna-bot', label: 'GitHub' },
    { icon: Code2, href: 'https://leetcode.com/u/vamshikrishna143/', label: 'LeetCode' },
  ];

  return (
    <header
      className={cn(
        'fixed w-full top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-background/80 backdrop-blur-md border-b border-border py-4'
          : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="text-xl font-semibold tracking-tighter text-foreground">
          Vamshi<span className="text-primary">.</span>
        </a>

        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 hover:-translate-y-0.5"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-3 ml-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-all duration-200 hover:-translate-y-0.5"
                aria-label={label}
              >
                <Icon size={18} strokeWidth={1.5} />
              </a>
            ))}
          </div>
          <a
            href="https://drive.google.com/file/d/1Bwq-XbYbxwet1YYesP9o0yiJWxt4qFSZ/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs px-4 py-2"
          >
            <FileText size={14} strokeWidth={1.5} />
            Resume
          </a>
        </nav>

        <button
          className="md:hidden flex items-center"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          <div className="relative w-6 h-5">
            <span className={cn(
              "absolute h-0.5 w-6 bg-foreground transition-transform duration-300",
              mobileMenuOpen ? "rotate-45 translate-y-2" : "translate-y-0"
            )} />
            <span className={cn(
              "absolute top-2 h-0.5 w-6 bg-foreground transition-opacity duration-300",
              mobileMenuOpen && "opacity-0"
            )} />
            <span className={cn(
              "absolute top-4 h-0.5 w-6 bg-foreground transition-transform duration-300",
              mobileMenuOpen ? "-rotate-45 -translate-y-2" : "translate-y-0"
            )} />
          </div>
        </button>
      </div>

      <div className={cn(
        "fixed inset-0 z-40 bg-background flex flex-col justify-center items-center transition-all duration-300",
        mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
      )}>
        <nav className="flex flex-col items-center space-y-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xl font-medium text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex gap-6 mt-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label={label}
              >
                <Icon size={24} strokeWidth={1.5} />
              </a>
            ))}
          </div>
          <a
            href="https://drive.google.com/file/d/1Bwq-XbYbxwet1YYesP9o0yiJWxt4qFSZ/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-4"
            onClick={() => setMobileMenuOpen(false)}
          >
            <FileText size={16} strokeWidth={1.5} />
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
