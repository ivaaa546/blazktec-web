import { Clock, FileSpreadsheet, MessagesSquare, SearchX } from 'lucide-react';
import SectionHeader from './SectionHeader';

const problems = [
  {
    icon: Clock,
    title: 'Horas perdidas en tareas manuales',
    description: 'Tu equipo repite los mismos pasos y queda poco tiempo para lo que sí genera ingresos.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Hojas de cálculo que ya no alcanzan',
    description: 'Versiones distintas, datos duplicados y errores que se descubren tarde.',
  },
  {
    icon: MessagesSquare,
    title: 'Clientes y pedidos sin seguimiento',
    description: 'Los mensajes se acumulan y algunas oportunidades se quedan sin respuesta.',
  },
  {
    icon: SearchX,
    title: 'Decisiones sin información clara',
    description: 'Saber cómo va el negocio exige juntar datos de varios lugares.',
  },
];

export default function ProblemsSection() {
  return (
    <section className="bg-surface/70 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="El problema"
          title="¿Te suena familiar?"
          description="Si reconoces alguna de estas situaciones, hay un proceso que se puede mejorar."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem) => (
            <article key={problem.title} className="rounded-2xl border border-border bg-background p-6">
              <problem.icon className="mb-4 h-7 w-7 text-accent" aria-hidden />
              <h3 className="mb-2 text-lg font-bold">{problem.title}</h3>
              <p className="leading-relaxed text-muted">{problem.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
