import { Cog, Headphones, Target, TrendingUp } from 'lucide-react';
import SectionHeader from './SectionHeader';

const benefits = [
  {
    icon: Target,
    title: 'A tu medida',
    description: 'La solución se adapta a tu forma de trabajar, no al revés.',
  },
  {
    icon: TrendingUp,
    title: 'Enfocada en resultados',
    description: 'Definimos contigo qué debe mejorar antes de escribir la primera línea de código.',
  },
  {
    icon: Cog,
    title: 'Preparada para crecer',
    description: 'Usamos tecnología moderna que permite sumar funciones cuando las necesites.',
  },
  {
    icon: Headphones,
    title: 'Con acompañamiento',
    description: 'Capacitamos a tu equipo y seguimos contigo después de la entrega.',
  },
];

export default function WhyUsSection() {
  return (
    <section id="nosotros" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeader eyebrow="Por qué Solutecgy" title="Tecnología que responde a tu negocio" />
        <div className="grid gap-5 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="flex gap-5 rounded-2xl border border-border bg-surface/70 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                <benefit.icon className="h-6 w-6 text-accent" aria-hidden />
              </div>
              <div>
                <h3 className="mb-1 text-lg font-bold">{benefit.title}</h3>
                <p className="leading-relaxed text-muted">{benefit.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
