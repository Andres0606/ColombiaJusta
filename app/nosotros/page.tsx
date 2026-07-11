import { Users, Heart, Target, Award } from "lucide-react";

export default function NosotrosPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1B2A4A] via-[#2A3F6B] to-[#1B2A4A] py-24 text-white">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C8A951]">
            Colombia Justa
          </span>

          <h1 className="mt-4 text-5xl font-extrabold">
            Nosotros
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-white/80">
            Somos una organización comprometida con la defensa,
            promoción y protección de los derechos humanos en Colombia,
            trabajando por una sociedad más justa, equitativa y solidaria.
          </p>
        </div>
      </section>

      {/* Historia */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2">

          <div>
            <h2 className="text-3xl font-bold text-[#1B2A4A]">
              Nuestra Historia
            </h2>

            <p className="mt-6 leading-8 text-[#5A5A78]">
              Colombia Justa nació con el propósito de brindar apoyo jurídico,
              acompañamiento y formación en derechos humanos a comunidades,
              líderes sociales y personas en condición de vulnerabilidad.
            </p>

            <p className="mt-4 leading-8 text-[#5A5A78]">
              Nuestro trabajo busca fortalecer la cultura de los derechos
              humanos mediante la educación, la asesoría legal y la
              participación ciudadana.
            </p>
          </div>

          <div className="grid gap-6">

            <div className="rounded-xl border p-6">
              <Target className="mb-4 h-8 w-8 text-[#C8A951]" />

              <h3 className="font-bold text-[#1B2A4A]">
                Misión
              </h3>

              <p className="mt-3 text-[#5A5A78]">
                Defender y promover los derechos humanos mediante
                asesoría jurídica, educación y acompañamiento integral.
              </p>
            </div>

            <div className="rounded-xl border p-6">
              <Heart className="mb-4 h-8 w-8 text-[#C8A951]" />

              <h3 className="font-bold text-[#1B2A4A]">
                Visión
              </h3>

              <p className="mt-3 text-[#5A5A78]">
                Ser una organización referente en Colombia por su
                compromiso con la justicia, la dignidad humana y la
                construcción de paz.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-[#F8F6F1] py-20">
        <div className="mx-auto max-w-6xl px-6">

          <h2 className="mb-12 text-center text-3xl font-bold text-[#1B2A4A]">
            Nuestros Valores
          </h2>

          <div className="grid gap-8 md:grid-cols-3">

            <div className="rounded-xl bg-white p-8 shadow">
              <Users className="mb-4 h-8 w-8 text-[#C8A951]" />

              <h3 className="font-bold text-[#1B2A4A]">
                Compromiso
              </h3>

              <p className="mt-3 text-[#5A5A78]">
                Trabajamos con responsabilidad y vocación de servicio.
              </p>
            </div>

            <div className="rounded-xl bg-white p-8 shadow">
              <Award className="mb-4 h-8 w-8 text-[#C8A951]" />

              <h3 className="font-bold text-[#1B2A4A]">
                Transparencia
              </h3>

              <p className="mt-3 text-[#5A5A78]">
                Actuamos con ética, honestidad y responsabilidad.
              </p>
            </div>

            <div className="rounded-xl bg-white p-8 shadow">
              <Heart className="mb-4 h-8 w-8 text-[#C8A951]" />

              <h3 className="font-bold text-[#1B2A4A]">
                Solidaridad
              </h3>

              <p className="mt-3 text-[#5A5A78]">
                Creemos en la dignidad humana y en el apoyo a quienes
                más lo necesitan.
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}