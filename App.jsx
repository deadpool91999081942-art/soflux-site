
export default function App() {
  return (
    <div className="min-h-screen bg-[#041C44] text-white font-sans">
      <section className="px-6 py-16 max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-block bg-[#F5B321] text-[#041C44] px-4 py-1 rounded-full text-sm font-bold mb-4">
            BRAGANÇA E REGIÃO
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Soflux <span className="text-[#F5B321]">Estofados</span>
          </h1>

          <p className="text-xl text-gray-200 mb-6">
            Qualidade e confiança em cada limpeza.
          </p>

          <div className="space-y-3 mb-8 text-lg">
            <p>✔ Higienização profunda</p>
            <p>✔ Eliminação de ácaros e bactérias</p>
            <p>✔ Mais conforto e bem-estar</p>
            <p>✔ Atendimento rápido e profissional</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://wa.me/559185523320"
              target="_blank"
              className="bg-[#F5B321] text-[#041C44] px-6 py-4 rounded-2xl font-bold"
            >
              Agendar no WhatsApp
            </a>

            <a
              href="https://www.instagram.com/soflux.estofados"
              target="_blank"
              className="border border-white px-6 py-4 rounded-2xl font-bold"
            >
              Ver Instagram
            </a>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop"
            alt="Sofá"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      <section className="bg-white text-[#041C44] py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-extrabold text-center mb-12">
            Nossos Serviços
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Higienização de Sofás",
              "Limpeza de Colchões",
              "Cadeiras e Poltronas",
              "Impermeabilização",
              "Bancos Automotivos",
              "Limpeza Profunda",
            ].map((service, index) => (
              <div
                key={index}
                className="bg-[#041C44] text-white rounded-3xl p-8 shadow-xl"
              >
                <h3 className="text-2xl font-bold">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 text-center bg-[#F5B321] text-[#041C44]">
        <h2 className="text-5xl font-extrabold mb-6">
          Seu estofado merece esse cuidado!
        </h2>

        <a
          href="https://wa.me/559185523320"
          target="_blank"
          className="bg-[#041C44] text-white px-8 py-5 rounded-2xl font-bold text-xl inline-block"
        >
          Agendar Agora
        </a>
      </section>
    </div>
  )
}
