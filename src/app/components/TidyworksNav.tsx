import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TidyworksLogo } from './TidyworksLogo';

const navLinks = [
  { label: 'Home',     href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing',  href: '#pricing' },
  { label: 'Why Us',   href: '#why-us' },
  { label: 'Contact',  href: '#contact' },
];

export function TidyworksNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <a href="#home" onClick={() => setOpen(false)}>
            <TidyworksLogo className="h-10 w-auto" />
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-700 hover:text-[#1B7FD4] transition-colors font-medium text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden md:inline-block bg-[#1B7FD4] text-white px-5 py-2 rounded-lg hover:bg-[#1569B8] transition-colors font-medium shadow text-sm"
          >
            Get a Quote
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-gray-700"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-1">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 text-gray-700 hover:text-[#1B7FD4] hover:bg-blue-50 rounded-lg font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block bg-[#1B7FD4] text-white px-4 py-2 rounded-lg text-center font-medium hover:bg-[#1569B8] transition-colors"
              >
                Get a Quote
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
