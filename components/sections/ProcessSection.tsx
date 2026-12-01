import SectionHeader from './SectionHeader';

const steps = [
  { title: 'Análisis', description: 'Entendemos tus procesos y qué resultado necesitas.' },
  { title: 'Propuesta', description: 'Diseñamos la solución y definimos alcance, tiempos y costo.' },
  { title: 'Desarrollo', description: 'Construimos el sistema o la automatización a tu medida.' },
  { title: 'Implementación', description: 'Lo ponemos en marcha, lo probamos y capacitamos a tu equipo.' },
  { title: 'Soporte', description: 'Te acompañamos y aplicamos mejoras.' },
];

export default function ProcessSection() {
  return (
    <section id="proceso" className="bg-surface/70 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Proceso"
          title="Cómo trabajamos"
          description="Pasos claros para que sepas qué esperar desde el primer mensaje."
        />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-border bg-background p-6">
              <span className="mb-4 block text-4xl font-black text-field" aria-hidden>
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
              <p className="leading-relaxed text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
