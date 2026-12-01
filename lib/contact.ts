export const WHATSAPP_NUMBER = '50255641352';
export const CONTACT_EMAIL = 'ivanii5862@gmail.com';

export function whatsappUrl(
  message = 'Hola Solutecgy, quiero una cotización para mi negocio.'
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Texto oscuro sobre naranja/verde para que los botones se lean bien.
const cta =
  'inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50';

export const ctaPrimary = `${cta} bg-accent text-background hover:bg-accent/90 shadow-[0_0_30px_rgba(255,107,0,0.25)]`;
export const ctaSecondary = `${cta} border border-white/15 text-foreground hover:border-accent hover:text-accent`;
