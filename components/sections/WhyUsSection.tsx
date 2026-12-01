import { GraduationCap, Headphones, Puzzle, Search } from 'lucide-react';
import SectionHeader from './SectionHeader';

const benefits = [
  {
    icon: Search,
    title: 'Primero tu problema',
    description: 'Entendemos cómo trabajas antes de proponer tecnología.',
  },
  {
    icon: Puzzle,
    title: 'A tu medida',
    description: 'La solución se adapta a tu proceso, no al revés.',
  },
  {
    icon: GraduationCap,
    title: 'Tu equipo aprende a usarlo',
    description: 'La entrega incluye pruebas y capacitación.',
  },
  {
    icon: Headphones,
    title: 'No te dejamos solo',
    description: 'Damos soporte y mejoramos la solución contigo.',
  },
];

export default function WhyUsSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeader title="Por qué Solutecgy" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-start gap-5 rounded-2xl border border-white/5 bg-surface/30 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="mb-1 text-lg font-bold tracking-tight">{title}</h3>
                <p className="text-muted">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
