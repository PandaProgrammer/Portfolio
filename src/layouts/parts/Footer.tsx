import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/personal-life', label: 'About My Life' },
  { href: '/education', label: 'Education' },
  { href: '/work-experience', label: 'Work Experience' },
  { href: '/photography-portfolio', label: 'Photography' },
  { href: '/coding-portfolio', label: 'Coding' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer style={{ background: '#000000', borderTop: '2px solid #8b2fc9' }}>
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Copyright */}
          <div>
            <p className="text-sm" style={{ color: '#a0a0a0' }}>
              Copyright &copy; 2025 Kay's Portfolio &amp; Photography
            </p>
            <p className="text-sm mt-1" style={{ color: '#a0a0a0' }}>
              All Rights Reserved.
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 justify-start md:justify-center">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-xs transition-colors"
                style={{ color: '#a0a0a0' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#8b2fc9')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#a0a0a0')}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex gap-4 md:justify-end">
            <a
              href="https://www.facebook.com/pandakayphotography"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="transition-colors"
              style={{ color: '#ffffff' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#8b2fc9')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://www.instagram.com/pandakayphotography"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-colors"
              style={{ color: '#ffffff' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#8b2fc9')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/programmingpanda/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors"
              style={{ color: '#ffffff' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#8b2fc9')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
