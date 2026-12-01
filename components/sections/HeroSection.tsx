import { ArrowRight, Check, MessageCircle, X } from 'lucide-react';
import { ctaPrimary, ctaSecondary } from '@/components/ui/cta';
import { whatsappUrl } from '@/lib/contact';

const comparison = [
  { before: 'Datos repartidos en hojas y chats', after: 'Información en un solo lugar' },
  { before: 'Copiar y pegar lo mismo cada día', after: 'Tareas repetitivas automatizadas' },
  { before: 'Reportes armados a mano', after: 'Reportes disponibles cuando los pides' },
  { before: 'Seguimiento que depende de la memoria', after: 'Cada pendiente con estado y responsable' },
];

export default function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pt-40">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1A1A1A_1px,transparent_1px),linear-gradient(to_bottom,#1A1A1A_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_30%,#000_60%,transparent_100%)]" />
      <div className="pointer-events-none absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Sistemas web y automatización
          </p>
          <h1 className="text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Optimiza el trabajo de tu empresa y <span className="text-accent">genera resultados</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            Creamos sistemas y automatizaciones a la medida de tus procesos, para que tu equipo
            dedique menos tiempo a tareas manuales y más a atender y vender.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#cotizacion" className={`${ctaPrimary} px-7 py-4 text-base`}>
              Solicitar cotización gratuita
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`${ctaSecondary} px-7 py-4 text-base`}
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              Hablar por WhatsApp
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {['Sin costo ni compromiso', 'Solución a tu medida', 'Capacitación y soporte'].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-surface/80 p-6 sm:p-8">
          <p className="mb-6 text-sm font-semibold text-muted">Lo que buscamos cambiar en tu operación</p>
          <ul className="space-y-5">
            {comparison.map((row) => (
              <li key={row.after} className="border-b border-border pb-5 last:border-0 last:pb-0">
                <p className="flex items-start gap-3 text-sm text-muted">
                  <X className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span><span className="sr-only">Antes: </span>{row.before}</span>
                </p>
                <p className="mt-2 flex items-start gap-3 font-semibold">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <span><span className="sr-only">Después: </span>{row.after}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
