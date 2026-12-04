'use client';
import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Users, Scale, HeartPulse, Send, FolderOpen, ShieldCheck, HeartHandshake, CheckCircle2, ArrowRight, Ear } from 'lucide-react';
import { whatsapp, email } from '@/components/layout/contact';
const services = [
 {id:'denuncias',title:'Denuncia de violaciones de Derechos Humanos',type:'Denuncia por violación de Derechos Humanos',description:'Reporte casos de amenaza, discriminación, violencia, abuso de autoridad o vulneración de derechos fundamentales.',button:'Solicitar orientación para denunciar',icon:Users},
 {id:'peticion',title:'Derecho de Petición',type:'Derecho de Petición',description:'Solicite orientación para presentar peticiones, pedir información, documentos o respuestas ante entidades públicas o privadas.',button:'Solicitar derecho de petición',icon:FolderOpen},
 {id:'tutela',title:'Acción de Tutela',type:'Acción de Tutela',description:'Reciba orientación para proteger sus derechos fundamentales cuando estén siendo vulnerados o amenazados.',button:'Solicitar tutela',icon:Scale},
 {id:'salud',title:'Derecho a la Salud',type:'Vulneración del Derecho a la Salud',description:'Reciba orientación ante dificultades de acceso a medicamentos, procedimientos, citas, autorizaciones o atención médica.',button:'Solicitar apoyo en salud',icon:HeartPulse},
];
const rights=['Salud','Vida','Integridad','Petición','Debido proceso','Igualdad','Educación','Otro'];
const help=[['Denuncia','Si desea reportar una posible violación de derechos humanos.'],['Derecho de Petición','Si necesita presentar una solicitud formal ante una entidad.'],['Acción de Tutela','Si un derecho fundamental está amenazado o vulnerado.'],['Derecho a la Salud','Si enfrenta dificultades para acceder a servicios médicos.']];
export default function Home(){
 const [type,setType]=useState('');
 const [selected,setSelected]=useState<string[]>([]);
 const [description,setDescription]=useState('');
 const [consent,setConsent]=useState(false);
 const [error,setError]=useState('');
 const selectService=(value:string)=>{setType(value);if(value===services[3].type)setSelected(prev=>prev.includes('Salud')?prev:[...prev,'Salud']);document.getElementById('orientacion')?.scrollIntoView({behavior:'smooth'});};
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setError('');const data=new FormData(e.currentTarget);
  const name=String(data.get('nombre')??'').trim();const city=String(data.get('ciudad')??'').trim();
  if(!name||!city||!type||!description.trim()||!consent){setError('Complete los campos obligatorios y confirme su autorización.');return;}
  const message=['Hola, Fundación Colombia Digna y Libre.','Solicito orientación.',`Nombre: ${name}`,`Teléfono: ${data.get('telefono')}`,`Correo: ${data.get('correo')||'No indicado'}`,`Ciudad: ${city}`,`Tipo: ${type}`,`Entidad: ${data.get('entidad')||'No indicada'}`,`Derechos: ${selected.join(', ')||'Sin especificar'}`,`Descripción general: ${description.trim()}`].join('\n');
  window.location.assign(whatsapp(message));
 }
 return <>
 <section className="hero-section" id="inicio"><div className="site-container hero-grid"><div className="hero-copy"><h1 className="hero-title"><span className="hero-line">Protegemos y orientamos</span>{" "}<span className="hero-line">frente a la vulneración de</span>{" "}<span className="hero-line hero-highlight">sus derechos</span></h1><p className="hero-description">Reciba acompañamiento para denunciar violaciones de derechos humanos, solicitar un derecho de petición, interponer una acción de tutela y defender su derecho a la salud.</p><div className="hero-actions"><a href="#orientacion" className="btn-primary"><Send size={18}/>Iniciar solicitud</a><a href="#servicios" className="btn-outline">Conocer servicios</a></div></div><div className="hero-art"><Image src="/images/cdl-hero-limpio.webp" alt="Ilustración de orientación ciudadana y justicia en Colombia" width={1380} height={724} priority sizes="(max-width: 760px) 100vw, 55vw"/></div></div></section>
 <section id="servicios" className="site-container services-section"><h2 className="section-title section-heading">Nuestros servicios</h2><div className="services-grid">{services.map(s=><article id={s.id} className="service-card" key={s.id}><div className="service-card-header"><span className="service-icon"><s.icon size={29}/></span><h3 className="service-title">{s.title}</h3></div><p className="service-description">{s.description}</p><button type="button" className="btn-primary btn-block" onClick={()=>selectService(s.type)}><Send size={16}/>{s.button}</button></article>)}</div></section>
 <section id="orientacion" className="orientation-section"><div className="site-container orientation-grid"><div className="form-card"><div className="form-heading"><h2>Solicita orientación</h2><p>Déjanos tus datos de contacto y cuéntanos brevemente tu situación.</p></div>
 <form onSubmit={submit} className="orientation-form"><div className="fields-grid">
 <label className="form-group"><span className="form-label">Nombre completo <b className="required-mark">*</b></span><input name="nombre" autoComplete="name" className="form-input" placeholder="Ej. María López" required maxLength={100}/></label>
 <label className="form-group"><span className="form-label">Teléfono / WhatsApp <b className="required-mark">*</b></span><input name="telefono" type="tel" autoComplete="tel" className="form-input" placeholder="Ej. 310 123 4567" required maxLength={30}/></label>
 <label className="form-group"><span className="form-label">Correo electrónico (opcional)</span><input name="correo" type="email" autoComplete="email" className="form-input" placeholder="Ej. maria@correo.com" maxLength={150}/></label>
 <label className="form-group"><span className="form-label">Ciudad / Municipio <b className="required-mark">*</b></span><input name="ciudad" autoComplete="address-level2" className="form-input" placeholder="Ej. Villavicencio" required maxLength={100}/></label>
 <label className="form-group"><span className="form-label">Tipo de solicitud <b className="required-mark">*</b></span><select className="form-select" value={type} onChange={e=>setType(e.target.value)} required><option value="">Seleccione una opción</option>{services.map(s=><option key={s.id}>{s.type}</option>)}<option>Orientación Jurídica</option><option>Otro</option></select></label>
 <label className="form-group"><span className="form-label">Entidad (opcional)</span><input name="entidad" className="form-input" placeholder="Ej. EPS, Alcaldía, empresa" maxLength={150}/></label>
 </div>
 <fieldset><legend className="form-label">Derecho vulnerado (opcional)</legend><div className="rights-grid">{rights.map(r=><label className="right-option" key={r}><input type="checkbox" checked={selected.includes(r)} onChange={e=>setSelected(old=>e.target.checked?[...old,r]:old.filter(x=>x!==r))}/>{r}</label>)}</div></fieldset>
 <label className="form-group"><span className="form-label">Describa brevemente los hechos <b className="required-mark">*</b></span><textarea className="form-textarea" required value={description} onChange={e=>setDescription(e.target.value)} maxLength={1000} placeholder="Cuéntenos de forma general qué ocurrió y qué orientación necesita."/><small className="counter">{description.length} / 1.000</small></label>
 <div className="upload-area"><FolderOpen size={26}/><div><strong>Documentos de soporte</strong><p>Por ahora no se cargan archivos en esta web. Solicite un canal seguro para compartirlos después de recibir orientación.</p></div></div>
 <p className="privacy-note">No incluya números de identificación, historias clínicas, nombres de víctimas o datos sensibles. WhatsApp abrirá un mensaje para que usted lo revise y decida si enviarlo. Esta solicitud no constituye una denuncia oficial ni una radicación judicial. Para consultas sobre sus datos: <a href={`mailto:${email}`}>{email}</a>.</p>
 <div className="form-bottom"><label className="consent"><input type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>Autorizo el uso de mis datos de contacto para recibir respuesta a esta solicitud y entiendo que se abrirá WhatsApp. *</span></label><button className="btn-primary" type="submit"><Send size={18}/>Continuar a WhatsApp</button></div>{error&&<p role="alert" className="form-error">{error}</p>}
 </form></div><aside className="help-panel"><h2 className="help-panel-title"><span className="question-mark">?</span>¿Qué tipo de ayuda necesita?</h2>{help.map(([title,text])=><div className="help-item" key={title}><CheckCircle2 size={23}/><p>{text}<br/><strong>{title}.</strong></p></div>)}<Scale className="help-watermark" size={105} aria-hidden="true"/></aside></div></section>
 <section className="site-container trust-grid" aria-label="Nuestro compromiso">{[{title:'Atención respetuosa',text:'Procure compartir únicamente información necesaria.',Icon:ShieldCheck},{title:'Acompañamiento jurídico',text:'Orientación sobre la ruta adecuada para su caso.',Icon:HeartHandshake},{title:'Respuesta orientadora',text:'Información sobre los pasos que puede seguir.',Icon:Ear}].map(({title,text,Icon})=><article className="trust-card" key={title}><span className="trust-icon"><Icon size={29}/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</section>
 <section id="programas" className="site-container programs-link"><Link href="/servicios">Conozca también nuestros programas <ArrowRight size={16}/></Link><Link href="/nosotros">Quiénes somos <ArrowRight size={16}/></Link></section>
 </>;
}
