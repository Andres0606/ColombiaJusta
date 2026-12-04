import Image from 'next/image';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { displayPhone, email, phone } from './contact';
export default function Footer(){return <footer id="contacto" className="institutional-footer"><div className="site-container footer-grid">
  <div className="footer-brand"><Image src="/images/cdl-logo.webp" width={80} height={70} alt="CDL"/><div><h2>Fundación<br/>Colombia Digna y Libre</h2><p>Defensa de los derechos humanos y acompañamiento a la ciudadanía.</p></div></div>
  <div><h2>Contáctenos</h2><a href={`tel:+${phone}`}><Phone size={17}/>{displayPhone}</a><a href={`mailto:${email}`}><Mail size={17}/><span className="break-anywhere">{email}</span></a><p className="flex items-center gap-2"><MapPin size={17}/>Villavicencio, Meta, Colombia</p></div>
  <div><h2>Información institucional</h2><Link href="/nosotros">Quiénes somos</Link><Link href="/servicios">Nuestros programas</Link><Link href="/#orientacion">Solicitar orientación</Link></div>
  </div></footer>}
