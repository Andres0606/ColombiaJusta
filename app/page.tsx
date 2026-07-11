'use client';

import { useState } from "react";
import {
  FileText,
  Shield,
  Briefcase,
  Heart,
  GraduationCap,
  Globe,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  Award,
  Users,
  Scale,
  Quote,
} from "lucide-react";

/* ─────────────────────────────────────────────
   Colombia Justa — Home Page
   ───────────────────────────────────────────── */

const services = [
  {
    Icon: FileText,
    title: "Derechos de Petición",
    description:
      "Redacción y radicación de derechos de petición ante entidades públicas y privadas para proteger tus derechos fundamentales.",
  },
  {
    Icon: Shield,
    title: "Acciones de Tutela",
    description:
      "Interposición de acciones de tutela para la protección inmediata de derechos fundamentales vulnerados o amenazados.",
  },
  {
    Icon: Briefcase,
    title: "Asesoría Jurídica Integral",
    description:
      "Acompañamiento legal en derecho civil, penal, laboral, familiar y comercial con enfoque en derechos humanos.",
  },
  {
    Icon: Heart,
    title: "Atención a Víctimas",
    description:
      "Orientación y acompañamiento a víctimas del conflicto armado en procesos de reparación y restitución de derechos.",
  },
  {
    Icon: GraduationCap,
    title: "Capacitación en DDHH",
    description:
      "Diplomados, talleres y seminarios en derechos humanos, DIH, liderazgo comunitario y resolución de conflictos.",
  },
  {
    Icon: Globe,
    title: "Apoyo a Migrantes",
    description:
      "Asesoría en procesos migratorios: visas, permisos de trabajo, solicitudes de refugio y nacionalización.",
  },
];

const stats = [
  { value: "5,000+", label: "Casos Atendidos" },
  { value: "15+", label: "Años de Experiencia" },
  { value: "98%", label: "Resolución Favorable" },
];

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [tipoConsulta, setTipoConsulta] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const enviarWhatsApp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !nombre ||
      !correo ||
      !telefono ||
      !tipoConsulta ||
      !descripcion
    ) {
      alert("Por favor complete todos los campos.");
      return;
    }

    const mensaje = `Hola, Colombia Justa.

Quiero solicitar una consulta.

👤 Nombre:
${nombre}

📧 Correo:
${correo}

📱 Teléfono:
${telefono}

📋 Tipo de consulta:
${tipoConsulta}

📝 Descripción:
${descripcion}`;

    const url = `https://wa.me/573108825150?text=${encodeURIComponent(
      mensaje
    )}`;

    window.open(url, "_blank");
  };

  return (
    <>
      {/* ═══════════════════════════════════════════
          SECTION 1 — HERO
          ═══════════════════════════════════════════ */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#1B2A4A] via-[#1B2A4A] to-[#0F1A30]">

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C8A951]/5" />

        <div className="pointer-events-none absolute -left-20 bottom-20 h-72 w-72 rounded-full bg-[#2A3F6B]/30" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 pt-28 pb-8 text-center sm:px-8 lg:pt-36 lg:pb-12">

          <div className="mb-8 h-1 w-16 rounded-full bg-[#C8A951]" />

          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Defendemos tus Derechos{" "}
            <span className="text-[#C8A951]">
              Construimos Justicia
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            Somos una organización comprometida con la defensa de los derechos
            humanos en Colombia. Brindamos asesoría jurídica integral,
            acompañamiento a víctimas y formación en DDHH para construir una
            sociedad más justa y equitativa.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">

            <a
              href="#contacto"
              className="inline-flex items-center rounded-lg bg-[#C8A951] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-[#1B2A4A] transition-all hover:bg-[#d4b85e]"
            >
              Consulta Gratuita
            </a>

            <a
              href="#servicios"
              className="inline-flex items-center rounded-lg border-2 border-white/30 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-white hover:bg-white/5"
            >
              Conoce Nuestros Servicios
            </a>

          </div>

        </div>

        <div className="border-t border-white/10 bg-white/[0.03]">

          <div className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">

            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center py-8"
              >
                <span className="text-3xl font-extrabold text-[#C8A951] sm:text-4xl">
                  {stat.value}
                </span>

                <span className="mt-1 text-xs font-semibold uppercase tracking-widest text-white/50">
                  {stat.label}
                </span>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ═══════════════════════════════════════════
          SECTION 2 — SERVICES OVERVIEW
          ═══════════════════════════════════════════ */}
          {/* ═══════════════════════════════════════════
    SECTION 2 — SERVICES OVERVIEW
═══════════════════════════════════════════ */}

<section
  id="servicios"
  className="bg-[#F8F6F1] px-6 py-24 sm:px-8"
>
  <div className="mx-auto max-w-7xl">

    {/* Encabezado */}
    <div className="mb-16 text-center">

      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8A951]">
        Lo que hacemos
      </span>

      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1B2A4A] sm:text-4xl">
        Nuestros Servicios
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#5A5A78]">
        Ofrecemos un portafolio integral de servicios jurídicos,
        defensa de derechos humanos y acompañamiento especializado
        para personas, familias y comunidades.
      </p>

    </div>

    {/* Tarjetas */}
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

      {services.map((service) => (
        <div
          key={service.title}
          className="group rounded-2xl border border-[#E8E4DD] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#C8A951] hover:shadow-xl"
        >

          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#1B2A4A]/5 text-[#1B2A4A] transition-colors group-hover:bg-[#C8A951]/15 group-hover:text-[#C8A951]">
            <service.Icon className="h-7 w-7" />
          </div>

          <h3 className="text-lg font-bold text-[#1B2A4A]">
            {service.title}
          </h3>

          <p className="mt-4 text-sm leading-7 text-[#5A5A78]">
            {service.description}
          </p>

        </div>
      ))}

    </div>

  </div>
</section>

{/* ═══════════════════════════════════════════
    SECTION 3 — ABOUT / MISSION
═══════════════════════════════════════════ */}
{/* ═══════════════════════════════════════════
    SECTION 3 — ABOUT / MISSION
═══════════════════════════════════════════ */}

<section className="bg-white px-6 py-24 sm:px-8">
  <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

    {/* Texto */}
    <div>

      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8A951]">
        Nuestra Organización
      </span>

      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1B2A4A] sm:text-4xl">
        ¿Quiénes Somos?
      </h2>

      <p className="mt-8 text-sm leading-8 text-[#5A5A78]">
        Colombia Justa es una organización comprometida con la defensa,
        promoción y protección de los derechos humanos en Colombia.
        Trabajamos para fortalecer la justicia social mediante la
        asesoría jurídica, la formación ciudadana y el acompañamiento
        integral a personas y comunidades.
      </p>

      <p className="mt-6 text-sm leading-8 text-[#5A5A78]">
        Nuestro propósito es brindar herramientas legales y educativas
        que permitan a cada ciudadano conocer, ejercer y defender sus
        derechos, promoviendo una cultura de respeto, equidad y
        solidaridad.
      </p>

      <div className="mt-10 space-y-6">

        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2D6A4F]/10 text-[#2D6A4F]">
            <Heart className="h-6 w-6" />
          </div>

          <div>
            <h3 className="font-bold text-[#1B2A4A]">
              Compromiso Social
            </h3>

            <p className="mt-2 text-sm leading-7 text-[#5A5A78]">
              Trabajamos de la mano con comunidades vulnerables para
              garantizar el acceso efectivo a la justicia y la protección
              de sus derechos fundamentales.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B2A4A]/10 text-[#1B2A4A]">
            <Scale className="h-6 w-6" />
          </div>

          <div>
            <h3 className="font-bold text-[#1B2A4A]">
              Excelencia Jurídica
            </h3>

            <p className="mt-2 text-sm leading-7 text-[#5A5A78]">
              Contamos con profesionales capacitados para brindar
              asesoría legal integral, ética y orientada a la defensa de
              los derechos humanos.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8A951]/15 text-[#C8A951]">
            <CheckCircle className="h-6 w-6" />
          </div>

          <div>
            <h3 className="font-bold text-[#1B2A4A]">
              Transparencia
            </h3>

            <p className="mt-2 text-sm leading-7 text-[#5A5A78]">
              Actuamos con honestidad, responsabilidad y respeto,
              manteniendo una comunicación clara y permanente con las
              personas que depositan su confianza en nuestra
              organización.
            </p>
          </div>
        </div>

      </div>

    </div>

    {/* Tarjeta lateral */}
    <div>

      <div className="rounded-3xl border border-[#E8E4DD] bg-gradient-to-br from-[#F8F6F1] to-white p-10 shadow-xl">

        <Quote className="mb-8 h-12 w-12 text-[#C8A951]" />

        <blockquote className="text-xl font-semibold leading-9 text-[#1B2A4A] italic">
          "La justicia se fortalece cuando cada persona conoce sus
          derechos, tiene acceso a la ley y encuentra una organización
          comprometida con defender su dignidad."
        </blockquote>

        <div className="mt-10 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#E8E4DD]" />

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8A951]">
            Colombia Justa
          </span>

          <div className="h-px flex-1 bg-[#E8E4DD]" />
        </div>

      </div>

    </div>

  </div>
</section>

{/* ═══════════════════════════════════════════
    SECTION 4 — WHY CHOOSE US
═══════════════════════════════════════════ */}
{/* ═══════════════════════════════════════════
    SECTION 4 — WHY CHOOSE US
═══════════════════════════════════════════ */}

<section className="relative overflow-hidden bg-[#1B2A4A] px-6 py-24 sm:px-8">

  {/* Decoración */}
  <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#C8A951]/10 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#2A3F6B]/40 blur-3xl" />

  <div className="relative mx-auto max-w-7xl">

    {/* Encabezado */}
    <div className="mb-16 text-center">

      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8A951]">
        ¿Por qué elegirnos?
      </span>

      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        La diferencia de
        <span className="text-[#C8A951]"> Colombia Justa</span>
      </h2>

      <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-white/70">
        Nuestro compromiso con la justicia, la transparencia y la defensa
        de los derechos humanos nos ha permitido acompañar a miles de
        personas en Colombia con resultados reales.
      </p>

    </div>

    {/* Tarjetas */}
    <div className="grid gap-8 md:grid-cols-3">

      <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-[#C8A951]/40 hover:bg-white/10">

        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#C8A951]/15 text-[#C8A951]">
          <Award className="h-7 w-7" />
        </div>

        <h3 className="text-xl font-bold text-white">
          Experiencia
        </h3>

        <p className="mt-4 text-sm leading-7 text-white/70">
          Más de quince años acompañando procesos jurídicos,
          comunitarios y de protección de derechos fundamentales en
          todo el territorio colombiano.
        </p>

      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-[#C8A951]/40 hover:bg-white/10">

        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#C8A951]/15 text-[#C8A951]">
          <Users className="h-7 w-7" />
        </div>

        <h3 className="text-xl font-bold text-white">
          Equipo Profesional
        </h3>

        <p className="mt-4 text-sm leading-7 text-white/70">
          Contamos con abogados y profesionales especializados en
          distintas áreas del derecho, preparados para brindar un
          acompañamiento integral y personalizado.
        </p>

      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-[#C8A951]/40 hover:bg-white/10">

        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#C8A951]/15 text-[#C8A951]">
          <CheckCircle className="h-7 w-7" />
        </div>

        <h3 className="text-xl font-bold text-white">
          Resultados
        </h3>

        <p className="mt-4 text-sm leading-7 text-white/70">
          Nuestro objetivo es brindar soluciones jurídicas eficaces,
          oportunas y orientadas a proteger los derechos de cada uno de
          nuestros usuarios.
        </p>

      </div>

    </div>

    {/* Estadísticas */}
    <div className="mt-20 grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur md:grid-cols-4">

      <div>
        <h3 className="text-4xl font-extrabold text-[#C8A951]">
          5000+
        </h3>

        <p className="mt-2 text-sm uppercase tracking-widest text-white/60">
          Casos Atendidos
        </p>
      </div>

      <div>
        <h3 className="text-4xl font-extrabold text-[#C8A951]">
          15+
        </h3>

        <p className="mt-2 text-sm uppercase tracking-widest text-white/60">
          Años de Experiencia
        </p>
      </div>

      <div>
        <h3 className="text-4xl font-extrabold text-[#C8A951]">
          98%
        </h3>

        <p className="mt-2 text-sm uppercase tracking-widest text-white/60">
          Casos Exitosos
        </p>
      </div>

      <div>
        <h3 className="text-4xl font-extrabold text-[#C8A951]">
          24/7
        </h3>

        <p className="mt-2 text-sm uppercase tracking-widest text-white/60">
          Atención
        </p>
      </div>

    </div>

  </div>

</section>

{/* ═══════════════════════════════════════════
    SECTION 5 — CONTACT
═══════════════════════════════════════════ */}

{/* ═══════════════════════════════════════════
    SECTION 5 — CONTACT
═══════════════════════════════════════════ */}

<section
  id="contacto"
  className="bg-[#F8F6F1] px-6 py-24 sm:px-8"
>
  <div className="mx-auto max-w-7xl">

    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">

      {/* ==============================
          Información de contacto
      ============================== */}

      <div className="space-y-8 lg:col-span-5">

        <div>

          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8A951]">
            Contáctanos
          </span>

          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#1B2A4A]">
            Estamos aquí para ayudarte
          </h2>

          <p className="mt-8 text-sm leading-8 text-[#5A5A78]">
            Agenda una consulta gratuita con nuestro equipo jurídico.
            Analizaremos tu caso y te orientaremos sobre la mejor
            estrategia para proteger tus derechos.
          </p>

        </div>

        <div className="space-y-6">

          <div className="flex items-start gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B2A4A]/5 text-[#1B2A4A]">
              <MapPin className="h-5 w-5" />
            </div>

            <div>

              <h4 className="font-bold text-[#1B2A4A]">
                Oficina Principal
              </h4>

              <p className="mt-2 text-sm text-[#5A5A78]">
                Villavicencio, Meta, Colombia
              </p>

            </div>

          </div>

          <div className="flex items-start gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B2A4A]/5 text-[#1B2A4A]">
              <Phone className="h-5 w-5" />
            </div>

            <div>

              <h4 className="font-bold text-[#1B2A4A]">
                Teléfono
              </h4>

              <a
                href="tel:+573108825150"
                className="mt-2 block text-sm text-[#5A5A78] transition-colors hover:text-[#C8A951]"
              >
                +57 310 882 5150
              </a>

            </div>

          </div>

          <div className="flex items-start gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B2A4A]/5 text-[#1B2A4A]">
              <Mail className="h-5 w-5" />
            </div>

            <div>

              <h4 className="font-bold text-[#1B2A4A]">
                Correo Electrónico
              </h4>

              <a
                href="mailto:correo@gmail.com"
                className="mt-2 block text-sm text-[#5A5A78] transition-colors hover:text-[#C8A951]"
              >
                correo@gmail.com
              </a>

            </div>

          </div>

        </div>

      </div>

      {/* ==============================
          Formulario
      ============================== */}

      <div className="rounded-2xl border border-[#E8E4DD] bg-white p-8 shadow-lg shadow-[#1B2A4A]/5 sm:p-10 lg:col-span-7">

        <h3 className="mb-6 text-lg font-bold text-[#1B2A4A]">
          Solicita tu Consulta Gratuita
        </h3>

        <form
          onSubmit={enviarWhatsApp}
          className="space-y-5"
        >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

  <div>
    <label
      htmlFor="contact-name"
      className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#1B2A4A]/70"
    >
      Nombre Completo
    </label>

    <input
      id="contact-name"
      type="text"
      value={nombre}
      onChange={(e) => setNombre(e.target.value)}
      placeholder="Ej. María López"
      className="w-full rounded-lg border border-[#E8E4DD] bg-[#F8F6F1] px-4 py-3 text-sm text-[#1B2A4A] focus:border-[#C8A951] focus:outline-none"
      required
    />
  </div>

  <div>
    <label
      htmlFor="contact-email"
      className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#1B2A4A]/70"
    >
      Correo Electrónico
    </label>

    <input
      id="contact-email"
      type="email"
      value={correo}
      onChange={(e) => setCorreo(e.target.value)}
      placeholder="correo@ejemplo.com"
      className="w-full rounded-lg border border-[#E8E4DD] bg-[#F8F6F1] px-4 py-3 text-sm text-[#1B2A4A] focus:border-[#C8A951] focus:outline-none"
      required
    />
  </div>

</div>

<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

  <div>
    <label
      htmlFor="contact-phone"
      className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#1B2A4A]/70"
    >
      Teléfono
    </label>

    <input
      id="contact-phone"
      type="tel"
      value={telefono}
      onChange={(e) => setTelefono(e.target.value)}
      placeholder="+57 310 882 5150"
      className="w-full rounded-lg border border-[#E8E4DD] bg-[#F8F6F1] px-4 py-3 text-sm text-[#1B2A4A] focus:border-[#C8A951] focus:outline-none"
      required
    />
  </div>

  <div>
    <label
      htmlFor="contact-service"
      className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#1B2A4A]/70"
    >
      Tipo de Consulta
    </label>

    <select
      id="contact-service"
      value={tipoConsulta}
      onChange={(e) => setTipoConsulta(e.target.value)}
      className="w-full rounded-lg border border-[#E8E4DD] bg-[#F8F6F1] px-4 py-3 text-sm text-[#1B2A4A] focus:border-[#C8A951] focus:outline-none"
      required
    >
      <option value="">Seleccione una opción</option>
      <option value="Derecho de Petición">Derecho de Petición</option>
      <option value="Tutela">Tutela</option>
      <option value="Asesoría Jurídica">Asesoría Jurídica</option>
      <option value="Atención a Víctimas">Atención a Víctimas</option>
      <option value="Capacitación DDHH">Capacitación DDHH</option>
      <option value="Apoyo a Migrantes">Apoyo a Migrantes</option>
      <option value="Otro">Otro</option>
    </select>
  </div>

</div>

<div>

  <label
    htmlFor="contact-message"
    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#1B2A4A]/70"
  >
    Descripción de su Caso
  </label>

  <textarea
    id="contact-message"
    rows={5}
    value={descripcion}
    onChange={(e) => setDescripcion(e.target.value)}
    placeholder="Cuéntenos brevemente cómo podemos ayudarle..."
    className="w-full rounded-lg border border-[#E8E4DD] bg-[#F8F6F1] px-4 py-3 text-sm text-[#1B2A4A] focus:border-[#C8A951] focus:outline-none"
    required
  />

</div>

<button
  type="submit"
  className="flex w-full items-center justify-center rounded-lg bg-[#25D366] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:scale-[1.02] hover:bg-[#20b85a]"
>
  Enviar por WhatsApp
</button>

<p className="text-center text-xs leading-6 text-[#5A5A78]">
  Al hacer clic en <strong>Enviar por WhatsApp</strong> se abrirá una
  conversación con nuestro equipo y el mensaje se generará automáticamente
  con la información diligenciada.
</p>

</form>

</div>

</div>

</div>

</section>

</>
);
}