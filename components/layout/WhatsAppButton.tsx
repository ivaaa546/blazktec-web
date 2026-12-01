import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/contact';

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-4 font-bold text-[#06210f] shadow-lg transition-colors hover:bg-[#20BA5A]"
      aria-label="Escríbenos por WhatsApp"
    >
      <MessageCircle size={26} aria-hidden />
      <span className="hidden lg:inline">¿Hablamos?</span>
    </a>
  );
}
