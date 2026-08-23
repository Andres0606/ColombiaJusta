import { MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";

const serviceLinks = [
  { label: "Derechos de Petición", href: "/servicios#peticion" },
  { label: "Acciones de Tutela", href: "/servicios#tutela" },
  { label: "Asesoría Jurídica", href: "/servicios#asesoria" },
  { label: "Atención a Víctimas", href: "/servicios#victimas" },
  { label: "Capacitación DDHH", href: "/servicios#capacitacion" },
  { label: "Apoyo a Migrantes", href: "/servicios#migrantes" },
];

const legalLinks = [
  { label: "Política de Privacidad", href: "/politica-de-privacidad" },
  { label: "Términos y Condiciones", href: "/terminos-y-condiciones" },
  { label: "Transparencia", href: "/transparencia" },
  { label: "Rendición de Cuentas", href: "/rendicion-de-cuentas" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1B2A4A] px-6 pt-16 pb-8 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/5 text-[#C8A951]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-6 w-6"
                >
                  <path d="M12 3v18M5 7l-3 6a3 3 0 006 0l-3-6zM19 7l-3 6a3 3 0 006 0l-3-6zM5 7h14M8 21h8" />
                </svg>
              </div>

              <div>
                <p className="text-base font-bold leading-tight text-white">
                  Colombia Justa
                </p>

                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#C8A951]">
                  Derechos Humanos
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Organización dedicada a la defensa, promoción y protección de
              los derechos humanos en Colombia. Formamos líderes,
              acompañamos víctimas y construimos justicia.
            </p>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#C8A951]">
              Servicios
            </h4>

            <ul className="mt-5 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-[#C8A951]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#C8A951]">
              Contacto
            </h4>

            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A951]" />

                <span className="text-sm text-white/70">
                  Villavicencio, Meta, Colombia
                </span>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A951]" />

                <a
                  href="tel:+573108825150"
                  className="text-sm text-white/70 transition-colors hover:text-[#C8A951]"
                >
                  +57 310 882 5150
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A951]" />

                  <a
                    href="mailto:colombiajusta@derechoshumanos.com.co"
                    className="transition hover:text-[#F4AE1A]"
                  >
                    colombiajusta@derechoshumanos.com.co
                  </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#C8A951]">
              Legal
            </h4>

            <ul className="mt-5 space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-[#C8A951]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Colombia Justa. Todos los derechos reservados.
          </p>

          <p className="text-xs text-white/50">
            Hecho con <span className="text-[#8B2635]">♥</span> por la justicia y la dignidad humana
          </p>
        </div>
      </div>
    </footer>
  );
}