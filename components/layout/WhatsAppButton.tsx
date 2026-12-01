import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/contact';

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-6 bottom-6 z-50 rounded-full bg-[#25D366] p-4 text-background shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#20BA5A]"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
