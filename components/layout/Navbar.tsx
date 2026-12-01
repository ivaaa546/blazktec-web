'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { ctaPrimary } from '@/components/ui/cta';

const navLinks = [
  { href: '#servicios', label: 'Soluciones' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#preguntas', label: 'Preguntas' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={close}>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-xl font-black text-background" aria-hidden>S</span>
          <span className="text-2xl font-black tracking-tighter">
            SOLUTEC<span className="text-accent">GY</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-muted transition-colors hover:text-accent">
              {link.label}
            </a>
          ))}
          <a href="#cotizacion" className={`${ctaPrimary} px-5 py-2.5 text-sm`}>Cotizar gratis</a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="menu-movil"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="p-2 transition-colors hover:text-accent md:hidden"
        >
          {isOpen ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
        </button>
      </div>

      {isOpen && (
        <div id="menu-movil" className="space-y-2 border-t border-border bg-surface px-4 py-4 md:hidden">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={close} className="block py-2 text-muted hover:text-foreground">
              {link.label}
            </a>
          ))}
          <a href="#cotizacion" onClick={close} className={`${ctaPrimary} w-full py-3`}>Solicitar cotización gratuita</a>
        </div>
      )}
    </nav>
  );
}
