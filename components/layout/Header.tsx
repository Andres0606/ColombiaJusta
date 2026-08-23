"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      {/* BARRA SUPERIOR */}
      <div className="hidden bg-[#06335b] text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <div className="flex gap-8">
            <span>📍 Villavicencio, Meta - Colombia</span>
            <span>◷ Lun - Vie 8:00 a.m. - 5:00 p.m.</span>
          </div>

          <span>☎ Línea de orientación: +57 310 882 5150</span>
        </div>
      </div>

      {/* HEADER PRINCIPAL */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
        <div className="mx-auto flex h-[92px] max-w-7xl items-center justify-between px-6">
          
          {/* LOGO */}
          <Link href="/" className="relative block h-[65px] w-[250px]">
            <Image
              src="/images/imagen2.png"
              alt="Colombia Justa Derechos Humanos"
              fill
              priority
              className="object-contain object-left"
            />
          </Link>

          {/* DESKTOP */}
          <nav className="hidden items-center gap-7 lg:flex">
            <Link
              href="/"
              className="text-sm font-semibold text-[#073766] hover:text-[#F4AE1A]"
            >
              Inicio
            </Link>

            <Link
              href="/nosotros"
              className="text-sm font-semibold text-[#073766] hover:text-[#F4AE1A]"
            >
              Quiénes somos
            </Link>

            <Link
              href="/servicios"
              className="text-sm font-semibold text-[#073766] hover:text-[#F4AE1A]"
            >
              Nuestros programas
            </Link>

            <Link
              href="/#orientacion"
              className="text-sm font-semibold text-[#073766] hover:text-[#F4AE1A]"
            >
              Rutas de atención
            </Link>

            <Link
              href="/#programas"
              className="text-sm font-semibold text-[#073766] hover:text-[#F4AE1A]"
            >
              Actividades
            </Link>

            <Link
              href="/#orientacion"
              className="text-sm font-semibold text-[#073766] hover:text-[#F4AE1A]"
            >
              Contacto
            </Link>

            <Link
              href="/#orientacion"
              className="inline-flex items-center gap-2 rounded-md bg-[#F4AE1A] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#dfa014]"
            >
              <Phone className="h-4 w-4" />
              Solicitar orientación
            </Link>
          </nav>

          {/* MOBILE */}
          <button
            type="button"
            onClick={() => setAbierto(!abierto)}
            className="text-[#073766] lg:hidden"
            aria-label="Abrir menú"
          >
            {abierto ? (
              <X className="h-7 w-7" />
            ) : (
              <Menu className="h-7 w-7" />
            )}
          </button>
        </div>

        {/* MENÚ MOBILE */}
        {abierto && (
          <nav className="border-t bg-white px-6 py-6 lg:hidden">
            <div className="flex flex-col gap-5">
              <Link href="/" onClick={() => setAbierto(false)}>
                Inicio
              </Link>

              <Link
                href="/nosotros"
                onClick={() => setAbierto(false)}
              >
                Quiénes somos
              </Link>

              <Link
                href="/servicios"
                onClick={() => setAbierto(false)}
              >
                Nuestros programas
              </Link>

              <Link
                href="/#orientacion"
                onClick={() => setAbierto(false)}
              >
                Rutas de atención
              </Link>

              <Link
                href="/#programas"
                onClick={() => setAbierto(false)}
              >
                Actividades
              </Link>

              <Link
                href="/#orientacion"
                onClick={() => setAbierto(false)}
                className="rounded-md bg-[#F4AE1A] px-5 py-3 text-center font-bold text-white"
              >
                Solicitar orientación
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}