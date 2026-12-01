import { Plus } from 'lucide-react';
import SectionHeader from './SectionHeader';

const faqs = [
  {
    question: '¿Cuánto cuesta una solución?',
    answer: 'Depende del alcance. Revisamos tu caso y te enviamos una propuesta con el costo, sin cobrar por la cotización y sin compromiso.',
  },
  {
    question: '¿Cuánto tiempo toma?',
    answer: 'Varía según la complejidad. Los tiempos se definen en la propuesta, antes de empezar a construir.',
  },
  {
    question: 'No sé exactamente qué necesito. ¿Pueden ayudarme?',
    answer: 'Sí. Basta con que nos cuentes qué tarea te quita más tiempo o dónde se producen errores; a partir de ahí te orientamos.',
  },
  {
    question: 'Hoy trabajo con Excel y WhatsApp. ¿Sirve de punto de partida?',
    answer: 'Sí. Nos muestran cómo trabajan actualmente y evaluamos qué conviene conservar, conectar o reemplazar.',
  },
  {
    question: '¿Qué pasa después de la entrega?',
    answer: 'Capacitamos a tu equipo y te acompañamos con soporte y mejoras. Las condiciones quedan indicadas en la propuesta.',
  },
];

export default function FaqSection() {
  return (
    <section id="preguntas" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeader eyebrow="Preguntas frecuentes" title="Antes de escribirnos" />
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-2xl border border-border bg-surface/70">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-45" aria-hidden />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
