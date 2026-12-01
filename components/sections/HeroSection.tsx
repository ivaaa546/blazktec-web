import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { ctaPrimary, ctaSecondary, whatsappUrl } from '@/lib/contact';

const guarantees = [
  'Cotización gratuita',
  'Sin compromiso',
  'Capacitación y soporte',
];

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[90svh] items-center justify-center overflow-hidden px-4 pt-32 pb-20 sm:px-6 lg:px-8"
    >
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1A1A1A_1px,transparent_1px),linear-gradient(to_bottom,#1A1A1A_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] opacity-40" />

      {/* Decorative Glows */}
      <div className="pointer-events-none absolute top-1/4 -left-20 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-accent/5 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl space-y-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Software a medida para negocios en Guatemala
        </p>

        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Deja de perder horas en tareas que{' '}
          <span className="text-accent">un sistema puede hacer</span>
        </h1>

        <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-muted sm:text-xl md:text-2xl">
          Creamos sitios web, sistemas y automatizaciones para ordenar tus ventas,
          pedidos e información. Cuéntanos qué te quita tiempo y te enviamos una
          propuesta.
        </p>

        <div className="flex flex-col justify-center gap-4 pt-2 sm:flex-row">
          <a href="#cotizacion" className={`${ctaPrimary} px-8 py-4 text-lg`}>
            Pedir cotización gratis
            <ArrowRight className="h-5 w-5" />
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`${ctaSecondary} px-8 py-4 text-lg`}
          >
            <MessageCircle className="h-5 w-5" />
            Hablar por WhatsApp
          </a>
        </div>

        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted">
          {guarantees.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
