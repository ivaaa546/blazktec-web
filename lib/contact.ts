export const WHATSAPP_NUMBER = '50255641352';
export const WHATSAPP_DISPLAY = '+502 5564 1352';
export const CONTACT_EMAIL = 'info@solutecgy.site';

export function whatsappUrl(
  message = 'Hola Solutecgy, vengo del sitio web y quiero más información sobre '
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
