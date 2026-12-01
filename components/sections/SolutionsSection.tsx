import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  FileText,
  MessageCircle,
  Package,
  ShoppingCart,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { whatsappUrl } from '@/lib/contact';

// Ejemplos de lo que se puede construir; no son casos de clientes.
const solutions = [
  {
    icon: ShoppingCart,
    problem: 'Los pedidos se pierden entre los chats',
    solution: 'Catálogo en línea que te envía cada pedido ordenado por WhatsApp.',
  },
  {
    icon: MessageCircle,
    problem: 'Respondes las mismas preguntas todo el día',
    solution: 'Asistente con IA que contesta en WhatsApp con la información de tu negocio.',
  },
  {
    icon: Package,
    problem: 'No sabes con certeza qué hay en inventario',
    solution: 'Sistema de ventas e inventario que se actualiza con cada venta.',
  },
  {
    icon: CalendarCheck,
    problem: 'Agendar citas te toma demasiados mensajes',
    solution: 'Reservas en línea para que tus clientes elijan fecha y hora.',
  },
  {
    icon: FileText,
    problem: 'Armas cotizaciones y documentos a mano',
    solution: 'Documentos que se generan solos a partir de tus datos.',
  },
  {
    icon: BarChart3,
    problem: 'Para saber cómo va el negocio, revisas varios Excel',
    solution: 'Panel con tus ventas y pendientes en un solo lugar.',
  },
];

export default function SolutionsSection() {
  return (
    <section id="soluciones" className="bg-surface/50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          title="¿Te pasa esto en tu negocio?"
          subtitle="Estos son ejemplos de lo que podemos construir para resolverlo."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map(({ icon: Icon, problem, solution }) => (
            <article
              key={problem}
              className="flex flex-col rounded-2xl border border-white/5 bg-background/60 p-6 transition-all duration-300 hover:border-accent/40"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-xl font-bold">{problem}</h3>
              <p className="mb-6 flex-1 leading-relaxed text-muted">{solution}</p>
              <a
                href={whatsappUrl(
                  `Hola Solutecgy, en mi negocio pasa esto: "${problem}". ¿Cómo me pueden ayudar?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-foreground"
              >
                Quiero resolverlo
                <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-muted">
          ¿Tu problema es otro?{' '}
          <a href="#cotizacion" className="font-semibold text-accent underline underline-offset-4">
            Cuéntanoslo
          </a>
        </p>
      </div>
    </section>
  );
}
