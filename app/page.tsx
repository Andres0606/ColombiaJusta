"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Scale,
  HeartPulse,
  Users,
  Ear,
  HandHeart,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  FolderOpen,
  HeartHandshake,
  ArrowRight,
  Send,
} from "lucide-react";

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

Quiero solicitar orientación.

Nombre: ${nombre}
Correo: ${correo}
Teléfono: ${telefono}
Tipo de solicitud: ${tipoConsulta}

Situación:
${descripcion}`;

    const url = `https://wa.me/573108825150?text=${encodeURIComponent(
      mensaje
    )}`;

    window.open(url, "_blank");
  };

  return (
    <>
      {/* ==================================================
          HERO
      ================================================== */}
      <section className="relative overflow-hidden bg-[#06335b]">
        <div className="mx-auto grid min-h-[560px] max-w-[1440px] lg:grid-cols-2">
          
          {/* IZQUIERDA */}
          <div className="relative z-10 flex items-center px-6 py-16 sm:px-10 lg:px-16 xl:px-20">
            <div className="max-w-xl">
              <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                Defendemos derechos.
                <span className="mt-1 block text-[#F4AE1A]">
                  Acompañamos vidas.
                </span>
              </h1>

              <p className="mt-7 max-w-lg text-base leading-8 text-white/85">
                Trabajamos por la dignidad humana, el acceso a la salud
                y la inclusión social de las personas más vulnerables.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#orientacion"
                  className="inline-flex items-center justify-center rounded-md bg-[#F4AE1A] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#dfa014]"
                >
                  Solicitar orientación
                </a>

                <a
                  href="#programas"
                  className="inline-flex items-center justify-center rounded-md border border-white/60 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Conocer nuestras rutas
                </a>
              </div>

              {/* MINI BENEFICIOS */}
              <div className="mt-12 grid gap-6 sm:grid-cols-3">
                <div>
                  <ShieldCheck className="mb-3 h-8 w-8 text-[#F4AE1A]" />
                  <h3 className="text-sm font-bold text-white">
                    Atención digna
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-white/65">
                    Escuchamos y orientamos cada situación.
                  </p>
                </div>

                <div>
                  <HandHeart className="mb-3 h-8 w-8 text-[#F4AE1A]" />
                  <h3 className="text-sm font-bold text-white">
                    Acompañamiento
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-white/65">
                    Te guiamos en cada paso del proceso.
                  </p>
                </div>

                <div>
                  <Users className="mb-3 h-8 w-8 text-[#F4AE1A]" />
                  <h3 className="text-sm font-bold text-white">
                    Resultados reales
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-white/65">
                    Trabajamos por soluciones y no por promesas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* DERECHA - IMAGEN HERO */}
          <div className="relative min-h-[420px] lg:min-h-full">
            <Image
              src="/images/imagen1.png"
              alt="Colombia Justa acompañamiento"
              fill
              priority
              className="object-cover"
            />

            {/* degradado para integrar foto */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#06335b] via-[#06335b]/20 to-transparent lg:block" />
          </div>
        </div>
      </section>

      {/* ==================================================
          ¿EN QUÉ PODEMOS AYUDARTE?
      ================================================== */}
      <section className="bg-[#FAFAFA] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold text-[#073766] sm:text-4xl">
            ¿En qué podemos ayudarte?
          </h2>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            
            {/* CARD 1 */}
            <div className="rounded-xl bg-white p-8 text-center shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#073766] text-white shadow-lg">
                <Scale className="h-10 w-10" />
              </div>

              <h3 className="mt-6 text-xl font-extrabold text-[#073766]">
                Derechos Humanos
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#626978]">
                Orientación y acompañamiento frente a vulneraciones de
                derechos fundamentales.
              </p>

              <ul className="mt-6 space-y-2 text-left text-sm text-[#4F5868]">
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Orientación jurídica
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Derechos de petición
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Acciones constitucionales
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Remisión a entidades competentes
                </li>
              </ul>

              <Link
                href="/servicios"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#073766]"
              >
                Conoce más
                <ArrowRight className="h-4 w-4 text-[#F4AE1A]" />
              </Link>
            </div>

            {/* CARD 2 */}
            <div className="rounded-xl bg-white p-8 text-center shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F4AE1A] text-white shadow-lg">
                <HeartPulse className="h-10 w-10" />
              </div>

              <h3 className="mt-6 text-xl font-extrabold text-[#073766]">
                Derecho a la Salud
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#626978]">
                Te orientamos y acompañamos para que accedas a los
                servicios de salud que necesitas.
              </p>

              <ul className="mt-6 space-y-2 text-left text-sm text-[#4F5868]">
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Barreras de acceso
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Medicamentos y tratamientos
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Citas y procedimientos
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Acompañamiento y seguimiento
                </li>
              </ul>

              <a
                href="#orientacion"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#073766]"
              >
                Conoce más
                <ArrowRight className="h-4 w-4 text-[#F4AE1A]" />
              </a>
            </div>

            {/* CARD 3 */}
            <div className="rounded-xl bg-white p-8 text-center shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#073766] text-white shadow-lg">
                <Users className="h-10 w-10" />
              </div>

              <h3 className="mt-6 text-xl font-extrabold text-[#073766]">
                Habitante de Calle
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#626978]">
                Promovemos la dignidad y los derechos de las personas
                en situación de calle.
              </p>

              <ul className="mt-6 space-y-2 text-left text-sm text-[#4F5868]">
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Orientación y documentación
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Acceso a salud y rutas sociales
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Alimentación e higiene
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Inclusión y oportunidades
                </li>
              </ul>

              <a
                href="#orientacion"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#073766]"
              >
                Conoce más
                <ArrowRight className="h-4 w-4 text-[#F4AE1A]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          RUTA DE ATENCIÓN + FORMULARIO
      ================================================== */}
      <section
        id="orientacion"
        className="bg-white px-6 py-16"
      >
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl bg-[#06335b] shadow-xl lg:grid-cols-[1.45fr_1fr]">
          
          {/* RUTA */}
          <div className="relative overflow-hidden p-8 text-white sm:p-10 lg:p-12">
            <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-white/5" />

            <h2 className="text-3xl font-extrabold">
              ¿Necesitas ayuda?
            </h2>

            <p className="mt-2 text-white/80">
              Esta es nuestra ruta de atención
            </p>

            <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white/10">
                  <Ear className="h-7 w-7" />
                </div>

                <h3 className="mt-5 font-bold text-[#F4AE1A]">
                  1. Escuchamos
                </h3>

                <p className="mt-2 text-xs leading-5 text-white/75">
                  Entendemos tu situación.
                </p>
              </div>

              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white/10">
                  <HandHeart className="h-7 w-7" />
                </div>

                <h3 className="mt-5 font-bold text-[#F4AE1A]">
                  2. Orientamos
                </h3>

                <p className="mt-2 text-xs leading-5 text-white/75">
                  Te explicamos tus derechos y opciones.
                </p>
              </div>

              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white/10">
                  <Scale className="h-7 w-7" />
                </div>

                <h3 className="mt-5 font-bold text-[#F4AE1A]">
                  3. Actuamos
                </h3>

                <p className="mt-2 text-xs leading-5 text-white/75">
                  Gestionamos y te acompañamos.
                </p>
              </div>

              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white/10">
                  <CheckCircle2 className="h-7 w-7" />
                </div>

                <h3 className="mt-5 font-bold text-[#F4AE1A]">
                  4. Hacemos seguimiento
                </h3>

                <p className="mt-2 text-xs leading-5 text-white/75">
                  Verificamos resultados y cerramos tu caso.
                </p>
              </div>
            </div>
          </div>

          {/* FORMULARIO */}
          <div className="m-5 rounded-xl bg-white p-7 lg:m-7">
            <h3 className="text-xl font-extrabold text-[#073766]">
              Solicita orientación
            </h3>

            <p className="mt-1 text-xs text-[#626978]">
              Cuéntanos tu caso, estamos para ayudarte.
            </p>

            <form
              onSubmit={enviarWhatsApp}
              className="mt-5 space-y-3"
            >
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Nombre completo"
                required
                className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#F4AE1A]"
              />

              <input
                type="tel"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="Teléfono / WhatsApp"
                required
                className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#F4AE1A]"
              />

              <input
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="Correo electrónico"
                required
                className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#F4AE1A]"
              />

              <select
                value={tipoConsulta}
                onChange={(e) => setTipoConsulta(e.target.value)}
                required
                className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#F4AE1A]"
              >
                <option value="">Tipo de solicitud</option>
                <option>Derechos Humanos</option>
                <option>Derecho a la Salud</option>
                <option>Habitante de Calle</option>
                <option>Derecho de Petición</option>
                <option>Acción de Tutela</option>
                <option>Otro</option>
              </select>

              <textarea
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                placeholder="Cuéntanos brevemente tu situación"
                rows={4}
                required
                className="w-full resize-none rounded-md border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#F4AE1A]"
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#F4AE1A] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#dfa014]"
              >
                <Send className="h-4 w-4" />
                Enviar solicitud
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ==================================================
          CIFRAS
      ================================================== */}
      <section className="bg-white px-6 pb-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold text-[#073766]">
            Colombia Justa{" "}
            <span className="text-[#F4AE1A]">
              en cifras
            </span>
          </h2>

          <div className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-5">
            <Stat
              icon={<Users />}
              value="1.250+"
              label="Personas orientadas"
            />

            <Stat
              icon={<FolderOpen />}
              value="780+"
              label="Casos acompañados"
            />

            <Stat
              icon={<CheckCircle2 />}
              value="520+"
              label="Soluciones alcanzadas"
            />

            <Stat
              icon={<MapPin />}
              value="35+"
              label="Jornadas realizadas"
            />

            <Stat
              icon={<HeartHandshake />}
              value="120+"
              label="Voluntarios activos"
            />
          </div>
        </div>
      </section>

      {/* ==================================================
          PROGRAMAS
      ================================================== */}
      <section
        id="programas"
        className="bg-[#FAFAFA] px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-extrabold text-[#073766]">
            Programas y{" "}
            <span className="text-[#F4AE1A]">
              actividades
            </span>
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Programa
              imagen="/images/imagen3.png"
              titulo="Colombia Justa en tu Barrio"
              descripcion="Jornadas de orientación y atención en diferentes sectores."
            />

            <Programa
              imagen="/images/imagen4.png"
              titulo="Salud con Justicia"
              descripcion="Promovemos el acceso efectivo al derecho a la salud."
            />

            <Programa
              imagen="/images/imagen5.png"
              titulo="Nadie es Invisible"
              descripcion="Trabajamos por la dignidad y los derechos de quienes más lo necesitan."
            />

            <Programa
              imagen="/images/imagen6.png"
              titulo="Educación en Derechos"
              descripcion="Formamos ciudadanos informados y empoderados."
            />
          </div>
        </div>
      </section>
    </>
  );
}


/* ==================================================
   COMPONENTE ESTADÍSTICA
================================================== */

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-[0_5px_20px_rgba(0,0,0,0.07)]">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#073766] text-[#F4AE1A]">
        {icon}
      </div>

      <div>
        <div className="text-xl font-extrabold text-[#073766]">
          {value}
        </div>

        <div className="mt-1 text-xs leading-4 text-[#626978]">
          {label}
        </div>
      </div>
    </div>
  );
}


/* ==================================================
   COMPONENTE PROGRAMA
================================================== */

function Programa({
  imagen,
  titulo,
  descripcion,
}: {
  imagen: string;
  titulo: string;
  descripcion: string;
}) {
  return (
    <article className="group relative h-[340px] overflow-hidden rounded-xl shadow-lg">
      <Image
        src={imagen}
        alt={titulo}
        fill
        className="object-cover transition duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#052d52] via-[#052d52]/55 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <h3 className="text-xl font-extrabold">
          {titulo}
        </h3>

        <p className="mt-3 text-sm leading-6 text-white/85">
          {descripcion}
        </p>

        <button className="mt-5 border border-[#F4AE1A] px-4 py-2 text-xs font-bold text-[#F4AE1A] transition hover:bg-[#F4AE1A] hover:text-white">
          Ver más
        </button>
      </div>
    </article>
  );
}