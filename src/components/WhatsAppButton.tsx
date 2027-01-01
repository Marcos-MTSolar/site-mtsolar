import { useState } from 'react';
import { X } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { contacts, whatsappUrl } from '../lib/contact';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="pointer-events-auto w-64 overflow-hidden rounded-xl bg-white shadow-[0_12px_40px_rgba(15,30,61,0.28)]">
          {contacts.map((contact) => (
            <a
              key={contact.number}
              href={whatsappUrl(contact.number)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border-b border-line px-4 py-3.5 last:border-0 hover:bg-light"
            >
              <span className="rounded-full bg-whatsapp p-2 text-dark"><WhatsAppIcon /></span>
              <span>
                <span className="block text-sm">{contact.name}</span>
                <span className="block font-semibold text-primary">{contact.label}</span>
              </span>
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Fechar opções do WhatsApp' : 'Falar no WhatsApp'}
        aria-expanded={isOpen}
        className={`pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full shadow-[0_6px_24px_rgba(15,30,61,0.3)] transition-colors ${
          isOpen ? 'bg-primary text-white' : 'bg-whatsapp text-white hover:bg-[#1FBF5B]'
        }`}
      >
        {isOpen ? <X size={26} /> : <WhatsAppIcon size={30} />}
      </button>
    </div>
  );
}
