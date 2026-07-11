'use client';

import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const telefono = '573108825150';

  const mensaje = encodeURIComponent(
    'Hola, Colombia Justa. Me gustaría recibir información sobre sus servicios jurídicos y de derechos humanos.'
  );

  return (
    <a
      href={`https://wa.me/${telefono}?text=${mensaje}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110"
    >
      <MessageCircle className="h-8 w-8" fill="white" />
    </a>
  );
}