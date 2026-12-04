'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
const links = [ ['Inicio','/'], ['Servicios','/#servicios'], ['Denuncias','/#denuncias'], ['Derecho de Petición','/#peticion'], ['Tutela','/#tutela'], ['Salud','/#salud'], ['Contacto','/#contacto'] ];
export default function Header() {
  const [open,setOpen] = useState(false);
  return <header className="institutional-header"><div className="site-container header-inner">
    <Link href="/" className="brand"><Image src="/images/cdl-logo.webp" width={76} height={66} alt="Emblema CDL"/><span>Fundación<br/>Colombia Digna y Libre</span></Link>
    <nav aria-label="Navegación principal" className="desktop-nav">{links.map(([label,href])=><Link key={href} href={href} className="nav-link">{label}</Link>)}<Link href="/#orientacion" className="btn-gold"><MessageCircle size={17}/>Solicitar orientación</Link></nav>
    <button className="menu-toggle" type="button" aria-label={open?'Cerrar menú':'Abrir menú'} aria-expanded={open} aria-controls="mobile-nav" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div>{open&&<nav id="mobile-nav" aria-label="Navegación móvil" className="mobile-nav site-container">{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<Link href="/nosotros" onClick={()=>setOpen(false)}>Quiénes somos</Link><Link className="btn-gold" href="/#orientacion" onClick={()=>setOpen(false)}>Solicitar orientación</Link></nav>}</header>;
}
