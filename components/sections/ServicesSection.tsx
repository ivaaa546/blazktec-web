import { ArrowRight, Check, Globe, Monitor, Workflow } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { whatsappUrl } from '@/lib/contact';

const services = [
  {
    icon: Globe,
    title: 'Sitios web que generan contactos',
    description: 'Para que te encuentren, entiendan lo que ofreces y te escriban.',
    features: [
      'Landing pages y sitios corporativos',
      'Botones de WhatsApp y formularios',
      'Diseño rápido y adaptado a celulares',
    ],
  },
  {
    icon: Monitor,
    title: 'Sistemas web a medida',
    description: 'Para controlar tu operación sin depender de hojas sueltas.',
    features: [
      'Ventas, inventario y clientes',
      'Paneles administrativos y reportes',
      'Usuarios para tu equipo',
    ],
  },
  {
    icon: Workflow,
    title: 'Automatizaciones e IA',
    description: 'Para que tu equipo deje de repetir el mismo trabajo.',
    features: [
      'Respuestas automáticas en WhatsApp',
      'Conexión entre las herramientas que ya usas',
      'Formularios y flujos sin captura manual',
    ],
  },
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Qué hacemos"
          subtitle="Empieza por lo que más te urge. Puedes crecer después."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description, features }) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl border border-border bg-surface p-8 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_40px_rgba(255,107,0,0.12)]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-2xl font-bold tracking-tight">{title}</h3>
              <p className="mb-6 text-muted">{description}</p>
              <ul className="mb-8 flex-1 space-y-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappUrl(`Hola Solutecgy, quiero cotizar: ${title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-accent transition-colors hover:text-foreground"
              >
                Cotizar este servicio
                <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
