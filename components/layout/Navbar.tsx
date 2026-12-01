'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { ctaPrimary } from '@/lib/contact';

const navLinks = [
  { href: '#soluciones', label: 'Soluciones' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#preguntas', label: 'Preguntas' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen
          ? 'border-b border-white/5 bg-background/90 py-0 backdrop-blur-xl'
          : 'bg-transparent py-2'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <Link href="/" className="group flex items-center">
            <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent shadow-[0_0_15px_rgba(255,107,0,0.4)] transition-transform duration-300 group-hover:rotate-12">
              <span className="text-xl font-black text-background">S</span>
            </div>
            <span className="text-2xl font-black tracking-tighter text-foreground">
              SOLUTEC<span className="text-accent">GY</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center space-x-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-2 text-sm font-medium uppercase tracking-widest text-muted transition-all duration-300 hover:text-accent"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a href="#cotizacion" className={`${ctaPrimary} px-5 py-2.5 text-sm`}>
              Cotizar gratis
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMobileMenuOpen}
            className="p-2 text-foreground transition-colors hover:text-accent md:hidden"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="border-t border-border bg-surface md:hidden">
          <div className="space-y-4 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="block py-2 text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a href="#cotizacion" onClick={closeMenu} className={`${ctaPrimary} w-full py-3`}>
              Cotizar gratis
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
