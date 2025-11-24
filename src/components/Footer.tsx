import { Mail, Linkedin, Github, Dribbble } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/boitumelo-maselwa-85b45a215?utm_source=share_via&utm_content=profile&utm_medium=member_ios', color: 'var(--portfolio-primary)' },
    { icon: Mail, label: 'Email', href: 'mailto:maselwaboitumelo90@gmail.com', color: 'var(--portfolio-accent-3)' },
  ];

  return (
    <footer className="bg-white border-t" style={{ 
      borderColor: 'var(--portfolio-muted)',
      background: 'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(233, 196, 106, 0.05) 100%)'
    }}>
      <div className="max-w-[1440px] mx-auto px-20 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div>
            <h3 style={{ 
              background: 'linear-gradient(135deg, var(--portfolio-primary) 0%, var(--portfolio-secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Boitumelo Maselwa
            </h3>
            <p className="mt-2 opacity-70">UI/UX Designer</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={link.label}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg"
                style={{ 
                  backgroundColor: link.color,
                  color: 'white'
                }}
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t text-center opacity-70" style={{ borderColor: 'var(--portfolio-muted)' }}>
          <small>© {currentYear} Boitumelo Maselwa. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}