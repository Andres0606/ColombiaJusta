import { MessageCircle } from 'lucide-react';
import { whatsapp } from './contact';
export default function WhatsAppButton(){return <a className="whatsapp-float" href={whatsapp('Hola, Fundación Colombia Digna y Libre. Quisiera recibir orientación.')} target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp"><MessageCircle size={29}/></a>}
