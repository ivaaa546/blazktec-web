import SectionHeader from './SectionHeader';

const steps = [
  { title: 'Nos cuentas', description: 'Explicas qué te quita tiempo o ventas.' },
  { title: 'Propuesta', description: 'Definimos la solución y te enviamos la cotización.' },
  { title: 'Desarrollo', description: 'Construimos tu sitio, sistema o automatización.' },
  { title: 'Entrega', description: 'Lo publicamos, probamos y capacitamos a tu equipo.' },
  { title: 'Soporte', description: 'Te acompañamos con ajustes y mejoras.' },
];

export default function ProcessSection() {
  return (
    <section id="proceso" className="bg-surface/50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          title="Cómo trabajamos"
          subtitle="Cinco pasos, desde tu problema hasta la solución funcionando."
        />

        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-white/5 bg-background/60 p-6">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent font-black text-background">
                {index + 1}
              </span>
              <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
