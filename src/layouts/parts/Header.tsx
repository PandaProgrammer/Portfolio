import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/personal-life', label: 'About My Life' },
    { href: '/education', label: 'Education' },
    { href: '/work-experience', label: 'Work Experience' },
    { href: '/photography-portfolio', label: 'Photography' },
    { href: '/coding-portfolio', label: 'Coding' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-sm"
      style={{ background: '#000000', borderBottom: '1px solid #8b2fc9' }}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/assets/screenshot-2026-07-06T21-38-38.jpg"
              alt="Panda mascot"
              className="h-12 w-auto object-contain shrink-0"
            />
            <span
              className="text-lg font-bold tracking-wide text-white group-hover:text-purple-400 transition-colors"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Kay's Portfolio
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-sm font-medium transition-colors"
                style={{
                  color: location.pathname === item.href ? '#8b2fc9' : '#e0e0e0',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#8b2fc9')}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color =
                    location.pathname === item.href ? '#8b2fc9' : '#e0e0e0')
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-md transition-colors text-white"
            style={{ border: '1px solid #8b2fc9' }}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4" style={{ borderTop: '1px solid #8b2fc9' }}>
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-sm font-medium py-2 transition-colors"
                  style={{
                    color: location.pathname === item.href ? '#8b2fc9' : '#e0e0e0',
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
