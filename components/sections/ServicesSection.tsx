import { ArrowRight, Globe, Monitor, Workflow } from 'lucide-react';
import type { ServiceValue } from '@/lib/services';
import SectionHeader from './SectionHeader';

const services: {
  value: ServiceValue;
  icon: typeof Monitor;
  title: string;
  outcome: string;
  features: string[];
  cta: string;
}[] = [
  {
    value: 'sistema-web',
    icon: Monitor,
    title: 'Sistemas web a medida',
    outcome: 'Controla tu operación desde un solo lugar.',
    features: [
      'Paneles administrativos',
      'Gestión de ventas y procesos internos',
      'Usuarios y permisos para tu equipo',
      'Información ordenada y reportes',
    ],
    cta: 'Cotizar un sistema',
  },
  {
    value: 'automatizacion',
    icon: Workflow,
    title: 'Automatizaciones e IA',
    outcome: 'Reduce el trabajo repetitivo de tu equipo.',
    features: [
      'Flujos y formularios automáticos',
      'Integraciones entre tus sistemas',
      'Asistentes de IA para atención por WhatsApp',
      'Consultas sobre tus documentos y datos',
    ],
    cta: 'Cotizar una automatización',
  },
  {
    value: 'sitio-web',
    icon: Globe,
    title: 'Sitios web que captan clientes',
    outcome: 'Haz que te encuentren y te contacten.',
    features: [
      'Landing pages para tus campañas',
      'Sitios corporativos',
      'Contacto directo por WhatsApp y formularios',
      'Diseño rápido y adaptado a celulares',
    ],
    cta: 'Cotizar un sitio web',
  },
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Soluciones"
          title="Qué podemos hacer por tu empresa"
          description="Empezamos por el proceso que más te cuesta hoy y construimos lo necesario para mejorarlo."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.value}
              className="flex flex-col rounded-2xl border border-border bg-surface p-8 transition-colors hover:border-accent/50"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
                <service.icon className="h-7 w-7 text-accent" aria-hidden />
              </div>
              <h3 className="text-2xl font-bold tracking-tight">{service.title}</h3>
              <p className="mt-2 font-medium text-foreground">{service.outcome}</p>
              <ul className="mb-8 mt-6 flex-1 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#cotizacion"
                data-service={service.value}
                className="inline-flex items-center gap-2 font-semibold transition-colors hover:text-accent"
              >
                {service.cta}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
