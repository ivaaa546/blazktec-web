import { Mail, MessageCircle } from 'lucide-react';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappUrl } from '@/lib/contact';
import QuoteForm from './QuoteForm';

const nextSteps = [
  'Nos cuentas qué quieres mejorar.',
  'Revisamos tu caso y aclaramos dudas contigo.',
  'Recibes una propuesta sin costo ni compromiso.',
];

export default function QuoteSection() {
  return (
    <section id="cotizacion" className="bg-surface/70 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">Contacto</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Cuéntanos qué proceso quieres mejorar
          </h2>
          <ol className="mt-8 space-y-4">
            {nextSteps.map((step, index) => (
              <li key={step} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-sm font-bold text-accent" aria-hidden>
                  {index + 1}
                </span>
                <span className="pt-1 text-muted">{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 space-y-4 border-t border-border pt-8">
            <p className="font-semibold">¿Prefieres escribirnos directamente?</p>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted transition-colors hover:text-accent">
              <MessageCircle className="h-5 w-5 text-accent" aria-hidden />
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 break-all text-muted transition-colors hover:text-accent">
              <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <QuoteForm />
      </div>
    </section>
  );
}
