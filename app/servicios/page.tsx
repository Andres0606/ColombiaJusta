'use client';

import {
  FileText,
  Shield,
  Briefcase,
  Heart,
  GraduationCap,
  Globe,
  CheckCircle2,
  ArrowRight,
  Phone,
} from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    id: 'peticion',
    icon: FileText,
    title: 'Derechos de Petición',
    description:
      'El derecho de petición es una herramienta fundamental consagrada en el Artículo 23 de la Constitución Política de Colombia. Permite a cualquier ciudadano dirigirse a las autoridades públicas o privadas para obtener respuestas oportunas y de fondo. Nuestro equipo jurídico especializado garantiza que su solicitud sea redactada con rigor técnico, presentada ante la entidad competente y debidamente rastreada hasta obtener una respuesta satisfactoria.',
    checklist: [
      'Redacción profesional de derechos de petición',
      'Radicación ante entidades públicas y privadas',
      'Seguimiento y gestión de respuesta',
      'Recursos de insistencia ante respuestas incompletas',
      'Asesoría sobre plazos legales y procedimientos',
    ],
  },
  {
    id: 'tutela',
    icon: Shield,
    title: 'Acciones de Tutela',
    description:
      'La acción de tutela es el mecanismo constitucional más efectivo para la protección inmediata de los derechos fundamentales cuando estos resultan vulnerados o amenazados por la acción u omisión de cualquier autoridad pública o particular. Nuestro equipo evalúa cada caso con rigurosidad, identifica los derechos comprometidos y elabora acciones de tutela sólidas que buscan la protección efectiva de sus derechos constitucionales.',
    checklist: [
      'Análisis de viabilidad del caso',
      'Redacción y presentación de la acción de tutela',
      'Solicitud de medidas cautelares',
      'Impugnación de fallos desfavorables',
      'Incidentes de desacato por incumplimiento',
    ],
  },
  {
    id: 'asesoria',
    icon: Briefcase,
    title: 'Asesoría Jurídica Integral',
    description:
      'Brindamos un servicio de asesoría jurídica integral que abarca las principales ramas del derecho colombiano. Nuestro equipo multidisciplinario de abogados especializados está preparado para atender sus necesidades legales con la más alta calidad profesional, ofreciendo soluciones estratégicas y personalizadas para cada situación particular.',
    checklist: [
      'Derecho Civil y de Familia',
      'Derecho Penal y Procedimiento Penal',
      'Derecho Laboral y Seguridad Social',
      'Derecho Administrativo',
      'Derecho Comercial y Empresarial',
    ],
  },
  {
    id: 'victimas',
    icon: Heart,
    title: 'Atención a Víctimas',
    description:
      'Colombia Justa acompaña de manera integral a las víctimas del conflicto armado interno, garantizando el acceso a los mecanismos de verdad, justicia, reparación y no repetición establecidos en la Ley 1448 de 2011. Nuestro compromiso es asegurar que cada víctima reciba la atención digna y oportuna que merece, guiándola a través de cada etapa del proceso de reparación.',
    checklist: [
      'Registro en la Unidad de Víctimas',
      'Procesos de reparación integral',
      'Restitución de tierras',
      'Acompañamiento psicosocial',
      'Indemnización administrativa',
    ],
  },
  {
    id: 'capacitacion',
    icon: GraduationCap,
    title: 'Capacitación en Derechos Humanos',
    description:
      'Formamos líderes y defensores de derechos humanos a través de programas educativos rigurosos y actualizados. Nuestros diplomados, talleres y seminarios están diseñados para fortalecer las capacidades de las comunidades, organizaciones sociales y profesionales comprometidos con la defensa y promoción de los derechos fundamentales en Colombia.',
    checklist: [
      'Diplomado en Derechos Humanos',
      'Diplomado en Atención y Protección de Víctimas',
      'Talleres de Liderazgo Comunitario',
      'Seminarios de Derecho Internacional Humanitario',
      'Formación en Resolución de Conflictos',
    ],
  },
  {
    id: 'migrantes',
    icon: Globe,
    title: 'Apoyo a Migrantes',
    description:
      'Comprendemos los desafíos que enfrentan las personas migrantes al buscar estabilidad y protección en un nuevo país. Nuestro equipo ofrece orientación especializada en trámites migratorios, protección internacional y acceso a derechos fundamentales, asegurando que cada persona reciba un acompañamiento humano y profesional durante todo su proceso.',
    checklist: [
      'Trámites de visas y permisos de trabajo',
      'Solicitudes de refugio y asilo',
      'Procesos de nacionalización',
      'Orientación sobre derechos de migrantes',
      'Certificaciones y legalizaciones',
    ],
  },
];

export default function ServiciosPage() {
  return (
    <main className="min-h-screen">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1B2A4A] via-[#2A3F6B] to-[#1B2A4A] py-28 text-white lg:py-36">
        {/* decorative shapes */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#C8A951]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#2D6A4F]/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="mb-4 inline-block rounded-full border border-[#C8A951]/30 bg-[#C8A951]/10 px-4 py-1.5 text-sm font-medium tracking-wide text-[#C8A951]">
            Comprometidos con sus derechos
          </span>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Nuestros Servicios
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
            Defendemos sus derechos con profesionalismo, ética y compromiso social
          </p>

          {/* quick-nav pills */}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {services.map((s) => (
              <Link
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm transition-all duration-300 hover:border-[#C8A951]/40 hover:bg-[#C8A951]/15 hover:text-[#C8A951]"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Service Detail Sections ── */}
      {services.map((service, idx) => {
        const Icon = service.icon;
        const isEven = idx % 2 === 0;
        const bgColor = isEven ? 'bg-white' : 'bg-[#F8F6F1]';

        return (
          <section
            key={service.id}
            id={service.id}
            className={`scroll-mt-20 ${bgColor}`}
          >
            <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
              <div
                className={`flex flex-col items-center gap-12 lg:gap-20 ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Text side */}
                <div className="flex-1">
                  <div className="mb-5 inline-flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1B2A4A] to-[#2A3F6B] text-white shadow-lg shadow-[#1B2A4A]/20">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="text-sm font-semibold uppercase tracking-widest text-[#C8A951]">
                      Servicio {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h2 className="text-3xl font-bold tracking-tight text-[#1B2A4A] md:text-4xl">
                    {service.title}
                  </h2>

                  <p className="mt-5 max-w-xl leading-relaxed text-[#5A5A78]">
                    {service.description}
                  </p>
                </div>

                {/* Checklist side */}
                <div className="w-full flex-1 lg:max-w-lg">
                  <div className="rounded-2xl border border-[#E8E4DD] bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-xl">
                    <h3 className="mb-6 text-lg font-semibold text-[#1B2A4A]">
                      ¿Qué incluye?
                    </h3>
                    <ul className="space-y-4">
                      {service.checklist.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 group">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2D6A4F] transition-transform duration-300 group-hover:scale-110" />
                          <span className="text-[#1B2A4A]/80 transition-colors duration-300 group-hover:text-[#1B2A4A]">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 border-t border-[#E8E4DD] pt-6">
                      <Link
                        href="/#contacto"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#C8A951] transition-all duration-300 hover:gap-3"
                      >
                        Solicitar este servicio
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ── Bottom CTA ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1B2A4A] via-[#2A3F6B] to-[#1B2A4A] py-20 text-white lg:py-28">
        <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#C8A951]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-[#2D6A4F]/10 blur-3xl" />

        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Inicie su consulta hoy
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            Nuestro equipo de profesionales está listo para atender su caso con la
            dedicación y la excelencia que usted merece.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/#contacto"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8A951] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-[#1B2A4A] shadow-lg shadow-[#C8A951]/25 transition-all duration-300 hover:bg-[#d4b85e] hover:shadow-xl hover:shadow-[#C8A951]/30"
            >
              <Phone className="h-4 w-4" />
              Contáctenos ahora
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}