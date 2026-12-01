import { ChevronDown } from 'lucide-react';
import SectionHeader from './SectionHeader';

const faqs = [
  {
    question: '¿Cuánto cuesta?',
    answer:
      'Depende de lo que necesites. Por eso la cotización es gratuita: revisamos tu caso y te enviamos una propuesta sin compromiso.',
  },
  {
    question: '¿Cuánto tiempo tarda?',
    answer:
      'Un sitio sencillo toma menos que un sistema completo. El plazo estimado se define según el alcance de tu proyecto, antes de empezar.',
  },
  {
    question: 'No sé qué necesito, ¿me pueden orientar?',
    answer:
      'Sí. No necesitas saber de tecnología: cuéntanos cómo trabajas hoy y qué te gustaría mejorar.',
  },
  {
    question: 'Hoy trabajo con Excel y WhatsApp, ¿sirve de algo?',
    answer:
      'Es un buen punto de partida. Revisamos qué conviene conservar, qué automatizar y si hace falta un sistema.',
  },
  {
    question: '¿Qué pasa después de la entrega?',
    answer: 'Capacitamos a tu equipo y damos soporte para ajustes y mejoras.',
  },
];

export default function FaqSection() {
  return (
    <section id="preguntas" className="bg-surface/50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeader title="Preguntas frecuentes" />

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-2xl border border-white/5 bg-background/60 open:border-accent/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-semibold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-6 pb-6 leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
