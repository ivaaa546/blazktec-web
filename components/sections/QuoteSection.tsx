import { Mail, MessageCircle } from 'lucide-react';
import QuoteForm from './QuoteForm';
import SectionHeader from './SectionHeader';
import { CONTACT_EMAIL, whatsappUrl } from '@/lib/contact';

export default function QuoteSection() {
  return (
    <section id="cotizacion" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <SectionHeader
          title="Pide tu cotización gratis"
          subtitle="Cuéntanos qué quieres mejorar. Sin costo ni compromiso."
        />

        <QuoteForm />

        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-sm text-muted sm:flex-row sm:gap-8">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-accent"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp: +502 5564 1352
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-accent"
          >
            <Mail className="h-4 w-4" />
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </section>
  );
}
