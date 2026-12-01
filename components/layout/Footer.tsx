import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappUrl } from '@/lib/contact';

export default function Footer() {
  return (
    <footer className="border-t border-border px-4 pb-24 pt-12 text-center sm:px-6 md:pb-12">
      <p className="text-3xl font-black tracking-tighter">
        SOLUTEC<span className="text-accent">GY</span>
      </p>
      <p className="mt-3 text-sm text-muted">Soluciones para optimizar el trabajo y generar resultados.</p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 text-sm sm:flex-row sm:gap-8">
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">
          WhatsApp {WHATSAPP_DISPLAY}
        </a>
        <a href={`mailto:${CONTACT_EMAIL}`} className="break-all text-muted hover:text-accent">{CONTACT_EMAIL}</a>
      </div>
      <p className="mt-8 text-sm text-muted">© {new Date().getFullYear()} Solutecgy.</p>
    </footer>
  );
}
