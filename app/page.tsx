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
      <section className="relative overflow-hidden bg-[#06335B]">
        <div className="grid min-h-[560px] w-full lg:grid-cols-[48%_52%]">

          {/* IZQUIERDA */}
          <div className="relative z-10 flex items-center px-6 py-16 sm:px-10 lg:px-16 xl:px-20">
            <div className="max-w-xl">

              <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                Defendemos derechos.

                <span className="mt-1 block text-[#F4AE1A]">
                  Acompañamos vidas.
                </span>
              </h1>

              <p className="mt-7 max-w-lg text-base leading-8 text-white/85 sm:text-[17px]">
                Trabajamos por la dignidad humana, el acceso a la salud
                y la inclusión social de las personas más vulnerables.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <a
                  href="#orientacion"
                  className="inline-flex items-center justify-center rounded-md bg-[#F4AE1A] px-7 py-4 text-sm font-bold text-white transition duration-200 hover:-translate-y-[1px] hover:bg-[#D99A11]"
                >
                  Solicitar orientación
                </a>

              <a
                href="#programas"
                className="inline-flex items-center justify-center rounded-md border border-white/70 px-7 py-4 text-sm font-bold !text-white transition duration-200 hover:border-[#F4AE1A] hover:bg-[#F4AE1A] hover:!text-white"
              >
                Conocer nuestras rutas
              </a>

              </div>

              {/* MINI BENEFICIOS */}
              <div className="mt-12 grid gap-7 sm:grid-cols-3">

                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-8 w-8 shrink-0 text-[#F4AE1A]" />

                  <div>
                    <h3 className="text-sm font-bold text-white">
                      Atención digna
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-white/65">
                      Escuchamos y orientamos cada situación.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <HandHeart className="mt-0.5 h-8 w-8 shrink-0 text-[#F4AE1A]" />

                  <div>
                    <h3 className="text-sm font-bold text-white">
                      Acompañamiento
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-white/65">
                      Te guiamos en cada paso del proceso.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-8 w-8 shrink-0 text-[#F4AE1A]" />

                  <div>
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
          </div>

          {/* DERECHA - IMAGEN HERO */}
          <div className="relative min-h-[420px] lg:min-h-full">

            <Image
              src="/images/imagen1.png"
              alt="Acompañamiento de Colombia Justa"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#06335B] via-[#06335B]/15 to-transparent" />

          </div>
        </div>
      </section>

      {/* ==================================================
          ¿EN QUÉ PODEMOS AYUDARTE?
      ================================================== */}
      <section className="bg-[#FAFAFA] px-6 py-20">

        <div className="mx-auto max-w-6xl">

          <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#073766] sm:text-4xl">
            ¿En qué podemos ayudarte?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-[#697386]">
            Nuestro equipo ofrece orientación y acompañamiento en diferentes
            situaciones relacionadas con la defensa y garantía de tus derechos.
          </p>

          <div className="mt-12 grid gap-7 md:grid-cols-3">

            {/* CARD 1 */}
            <div className="group flex flex-col rounded-2xl bg-white p-8 text-center shadow-[0_8px_30px_rgba(0,0,0,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(7,55,102,0.12)]">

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

              <ul className="mt-6 space-y-3 text-left text-sm text-[#4F5868]">

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Orientación jurídica
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Derechos de petición
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Acciones constitucionales
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Remisión a entidades competentes
                </li>

              </ul>

              <Link
                href="/servicios"
                className="mt-auto inline-flex items-center justify-center gap-2 pt-8 text-sm font-bold text-[#073766] transition hover:text-[#F4AE1A]"
              >
                Conoce más

                <ArrowRight className="h-4 w-4 text-[#F4AE1A]" />
              </Link>

            </div>

            {/* CARD 2 */}
            <div className="group flex flex-col rounded-2xl bg-white p-8 text-center shadow-[0_8px_30px_rgba(0,0,0,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(7,55,102,0.12)]">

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

              <ul className="mt-6 space-y-3 text-left text-sm text-[#4F5868]">

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Barreras de acceso
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Medicamentos y tratamientos
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Citas y procedimientos
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Acompañamiento y seguimiento
                </li>

              </ul>

              <a
                href="#orientacion"
                className="mt-auto inline-flex items-center justify-center gap-2 pt-8 text-sm font-bold text-[#073766] transition hover:text-[#F4AE1A]"
              >
                Conoce más

                <ArrowRight className="h-4 w-4 text-[#F4AE1A]" />
              </a>

            </div>

            {/* CARD 3 */}
            <div className="group flex flex-col rounded-2xl bg-white p-8 text-center shadow-[0_8px_30px_rgba(0,0,0,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(7,55,102,0.12)]">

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

              <ul className="mt-6 space-y-3 text-left text-sm text-[#4F5868]">

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Orientación y documentación
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Acceso a salud y rutas sociales
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Alimentación e higiene
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4AE1A]" />
                  Inclusión y oportunidades
                </li>

              </ul>

              <a
                href="#orientacion"
                className="mt-auto inline-flex items-center justify-center gap-2 pt-8 text-sm font-bold text-[#073766] transition hover:text-[#F4AE1A]"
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
        className="bg-white px-5 py-16 sm:px-6 lg:py-20"
      >

        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[24px] bg-[#073B67] shadow-[0_12px_40px_rgba(7,59,103,0.15)] lg:grid-cols-[1.42fr_1fr]">

          {/* ==================================================
              LADO IZQUIERDO
          ================================================== */}
          <div className="relative overflow-hidden px-8 py-10 text-white sm:px-10 lg:px-12 lg:py-12">

            {/* Decoración */}
            <div className="pointer-events-none absolute -bottom-36 -right-16 h-[320px] w-[320px] rounded-full bg-white/[0.04]" />

            <div className="pointer-events-none absolute -left-32 top-10 h-[260px] w-[260px] rounded-full bg-[#F4AE1A]/[0.04]" />

            <div className="relative z-10">

              {/* ENCABEZADO */}
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4AE1A]">
                  Ruta de atención
                </span>

                <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-[35px]">
                  ¿Necesitas ayuda?
                </h2>

                <p className="mt-3 max-w-lg text-sm leading-7 text-white/75">
                  Te acompañamos paso a paso para comprender tu situación,
                  identificar tus derechos y encontrar la ruta adecuada.
                </p>
              </div>

              {/* ==================================================
                  PASOS
              ================================================== */}
              <div className="relative mt-12">

                {/* LÍNEA */}
                <div className="absolute left-[8%] right-[8%] top-7 hidden h-px bg-gradient-to-r from-transparent via-white/30 to-transparent lg:block" />

                <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">

                  {/* PASO 1 */}
                  <div className="relative flex flex-col items-center text-center">

                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#174D77] shadow-[0_5px_15px_rgba(0,0,0,0.12)]">
                      <Ear className="h-7 w-7 text-white" />
                    </div>

                    <span className="mt-5 text-[11px] font-bold uppercase tracking-[0.12em] text-white/40">
                      Paso 01
                    </span>

                    <h3 className="mt-1 text-[15px] font-bold text-[#F4AE1A]">
                      Escuchamos
                    </h3>

                    <p className="mx-auto mt-2 max-w-[145px] text-[13px] leading-[1.65] text-white/75">
                      Entendemos tu situación y conocemos tus necesidades.
                    </p>

                  </div>

                  {/* PASO 2 */}
                  <div className="relative flex flex-col items-center text-center">

                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#174D77] shadow-[0_5px_15px_rgba(0,0,0,0.12)]">
                      <HandHeart className="h-7 w-7 text-white" />
                    </div>

                    <span className="mt-5 text-[11px] font-bold uppercase tracking-[0.12em] text-white/40">
                      Paso 02
                    </span>

                    <h3 className="mt-1 text-[15px] font-bold text-[#F4AE1A]">
                      Orientamos
                    </h3>

                    <p className="mx-auto mt-2 max-w-[145px] text-[13px] leading-[1.65] text-white/75">
                      Te explicamos tus derechos, rutas y opciones.
                    </p>

                  </div>

                  {/* PASO 3 */}
                  <div className="relative flex flex-col items-center text-center">

                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#174D77] shadow-[0_5px_15px_rgba(0,0,0,0.12)]">
                      <Scale className="h-7 w-7 text-white" />
                    </div>

                    <span className="mt-5 text-[11px] font-bold uppercase tracking-[0.12em] text-white/40">
                      Paso 03
                    </span>

                    <h3 className="mt-1 text-[15px] font-bold text-[#F4AE1A]">
                      Actuamos
                    </h3>

                    <p className="mx-auto mt-2 max-w-[145px] text-[13px] leading-[1.65] text-white/75">
                      Gestionamos tu caso y te acompañamos en el proceso.
                    </p>

                  </div>

                  {/* PASO 4 */}
                  <div className="relative flex flex-col items-center text-center">

                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#174D77] shadow-[0_5px_15px_rgba(0,0,0,0.12)]">
                      <CheckCircle2 className="h-7 w-7 text-white" />
                    </div>

                    <span className="mt-5 text-[11px] font-bold uppercase tracking-[0.12em] text-white/40">
                      Paso 04
                    </span>

                    <h3 className="mt-1 text-[15px] font-bold text-[#F4AE1A]">
                      Seguimos
                    </h3>

                    <p className="mx-auto mt-2 max-w-[145px] text-[13px] leading-[1.65] text-white/75">
                      Verificamos resultados y hacemos seguimiento a tu caso.
                    </p>

                  </div>

                </div>
              </div>

              {/* MENSAJE INFERIOR */}
              <div className="mt-10 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-5 py-4">

                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#F4AE1A]" />

                <p className="text-sm leading-6 text-white/75">
                  Cada caso es diferente. Nuestro equipo evaluará tu situación
                  para orientarte hacia la ruta de atención más adecuada.
                </p>

              </div>

            </div>
          </div>

          {/* ==================================================
              FORMULARIO
          ================================================== */}
          <div className="m-4 rounded-[19px] bg-white p-6 shadow-[0_8px_25px_rgba(0,0,0,0.08)] sm:m-5 sm:p-7 lg:p-8">

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F4AE1A]">
                Estamos para ayudarte
              </span>

              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#073766]">
                Solicita orientación
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#697386]">
                Déjanos tus datos y cuéntanos brevemente tu situación.
              </p>
            </div>

            <form
              onSubmit={enviarWhatsApp}
              className="mt-6 space-y-3.5"
            >

              {/* NOMBRE */}
              <div>
                <label
                  htmlFor="nombre"
                  className="mb-1.5 block text-xs font-semibold text-[#073766]/70"
                >
                  Nombre completo
                </label>

                <input
                  id="nombre"
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. María López"
                  required
                  className="w-full rounded-lg border border-[#DCE2E8] bg-white px-4 py-3 text-sm text-[#073766] outline-none transition placeholder:text-[#9AAABC] focus:border-[#F4AE1A] focus:ring-2 focus:ring-[#F4AE1A]/10"
                />
              </div>

              {/* TELÉFONO */}
              <div>
                <label
                  htmlFor="telefono"
                  className="mb-1.5 block text-xs font-semibold text-[#073766]/70"
                >
                  Teléfono / WhatsApp
                </label>

                <input
                  id="telefono"
                  type="tel"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  placeholder="+57 300 000 0000"
                  required
                  className="w-full rounded-lg border border-[#DCE2E8] bg-white px-4 py-3 text-sm text-[#073766] outline-none transition placeholder:text-[#9AAABC] focus:border-[#F4AE1A] focus:ring-2 focus:ring-[#F4AE1A]/10"
                />
              </div>

              {/* CORREO */}
              <div>
                <label
                  htmlFor="correo"
                  className="mb-1.5 block text-xs font-semibold text-[#073766]/70"
                >
                  Correo electrónico
                </label>

                <input
                  id="correo"
                  type="email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  placeholder="correo@ejemplo.com"
                  required
                  className="w-full rounded-lg border border-[#DCE2E8] bg-white px-4 py-3 text-sm text-[#073766] outline-none transition placeholder:text-[#9AAABC] focus:border-[#F4AE1A] focus:ring-2 focus:ring-[#F4AE1A]/10"
                />
              </div>

              {/* TIPO */}
              <div>
                <label
                  htmlFor="tipo"
                  className="mb-1.5 block text-xs font-semibold text-[#073766]/70"
                >
                  Tipo de solicitud
                </label>

                <select
                  id="tipo"
                  value={tipoConsulta}
                  onChange={(e) => setTipoConsulta(e.target.value)}
                  required
                  className="w-full cursor-pointer rounded-lg border border-[#DCE2E8] bg-white px-4 py-3 text-sm text-[#073766] outline-none transition focus:border-[#F4AE1A] focus:ring-2 focus:ring-[#F4AE1A]/10"
                >
                  <option value="">
                    Selecciona una opción
                  </option>

                  <option value="Derechos Humanos">
                    Derechos Humanos
                  </option>

                  <option value="Derecho a la Salud">
                    Derecho a la Salud
                  </option>

                  <option value="Habitante de Calle">
                    Habitante de Calle
                  </option>

                  <option value="Derecho de Petición">
                    Derecho de Petición
                  </option>

                  <option value="Acción de Tutela">
                    Acción de Tutela
                  </option>

                  <option value="Orientación Jurídica">
                    Orientación Jurídica
                  </option>

                  <option value="Otro">
                    Otro
                  </option>
                </select>
              </div>

              {/* DESCRIPCIÓN */}
              <div>
                <label
                  htmlFor="descripcion"
                  className="mb-1.5 block text-xs font-semibold text-[#073766]/70"
                >
                  Cuéntanos tu situación
                </label>

                <textarea
                  id="descripcion"
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  placeholder="Describe brevemente cómo podemos ayudarte..."
                  rows={4}
                  required
                  className="w-full resize-none rounded-lg border border-[#DCE2E8] bg-white px-4 py-3 text-sm leading-6 text-[#073766] outline-none transition placeholder:text-[#9AAABC] focus:border-[#F4AE1A] focus:ring-2 focus:ring-[#F4AE1A]/10"
                />
              </div>

              {/* BOTÓN */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F4AE1A] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition duration-200 hover:-translate-y-[1px] hover:bg-[#D99A11] hover:shadow-md"
              >
                <Send className="h-4 w-4" />

                Enviar solicitud
              </button>

              <p className="pt-1 text-center text-[11px] leading-5 text-[#8A95A5]">
                Al enviar la solicitud se abrirá WhatsApp con la información
                diligenciada.
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* ==================================================
          CIFRAS
      ================================================== */}
      <section className="bg-white px-6 pb-20 pt-4">

        <div className="mx-auto max-w-6xl">

          <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#073766]">
            Colombia Justa{" "}

            <span className="text-[#F4AE1A]">
              en cifras
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-7 text-[#697386]">
            Nuestro trabajo se refleja en las personas, comunidades y casos
            que hemos podido acompañar.
          </p>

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

          <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#073766]">
            Programas y{" "}

            <span className="text-[#F4AE1A]">
              actividades
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-[#697386]">
            Desarrollamos iniciativas de orientación, acompañamiento,
            educación y atención comunitaria.
          </p>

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
    <div className="group flex items-center gap-4 rounded-xl border border-[#EDF0F3] bg-white p-5 shadow-[0_5px_20px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(7,55,102,0.1)]">

      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#073766] text-[#F4AE1A] transition duration-300 group-hover:bg-[#F4AE1A] group-hover:text-white">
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
    <article className="group relative h-[360px] overflow-hidden rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.12)]">

      <Image
        src={imagen}
        alt={titulo}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover transition duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#052D52] via-[#052D52]/55 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-6 text-white">

        <h3 className="text-xl font-extrabold leading-tight">
          {titulo}
        </h3>

        <p className="mt-3 text-sm leading-6 text-white/85">
          {descripcion}
        </p>

        <a
          href="#orientacion"
          className="mt-5 inline-flex items-center gap-2 rounded-md border border-[#F4AE1A] px-4 py-2 text-xs font-bold text-[#F4AE1A] transition duration-200 hover:bg-[#F4AE1A] hover:text-white"
        >
          Ver más

          <ArrowRight className="h-3.5 w-3.5" />
        </a>

      </div>
    </article>
  );
}