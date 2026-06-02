import React from 'react';
import { Linkedin, Github, Code2 } from 'lucide-react';

const Footer: React.FC = () => {
  const socials = [
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/vamshi-krishna-adapala-8b2b352b7/' },
    { icon: Github, label: 'GitHub', href: 'https://github.com/vamshikrishna-bot' },
    { icon: Code2, label: 'LeetCode', href: 'https://leetcode.com/u/vamshikrishna143/' },
  ];

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="text-xl font-semibold tracking-tighter text-foreground">
              Vamshi<span className="text-primary">.</span>
            </span>
            <p className="mt-2 text-sm text-muted-foreground">
              Engineering Intelligence & Automation.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, label, href }) => (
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
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Vamshi Krishna Adapala. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
