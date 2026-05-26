import Link from 'next/link';

export default function SobrePage() {
  const equipe = [
    { nome: "Chef Ana", cargo: "Especialista em culinária mexicana contemporânea.", img: "/imagens/chef-ana.jpg" },
    { nome: "Bar Owner Lucas", cargo: "Criador de bebidas e coquetéis autorais.", img: "/imagens/bar-owner-lucas.jpg" },
    { nome: "Host Carla", cargo: "Recebe cada cliente com atenção e simpatia.", img: "/imagens/hoster-carla.jpg" },
    { nome: "Sous Chef Diego", cargo: "Responsável por garantir a qualidade e sabor dos pratos.", img: "/imagens/sous-chef.jpg" },
    { nome: "Pastry Chef Sofia", cargo: "Cria sobremesas que são verdadeiras obras de arte.", img: "/imagens/pastry-chef.jpg" },
    { nome: "Manager Rafael", cargo: "Garante que tudo funcione perfeitamente para nossos clientes.", img: "/imagens/manager-rafael.jpg" },
  ];

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <section className="text-center mb-16">
        <span className="text-accent uppercase tracking-widest text-xs font-bold italic">Sobre nós</span>
        <h2 className="text-4xl font-black mt-2">Nossa história e valores</h2>
        <p className="mt-4 opacity-70 max-w-2xl mx-auto">
          Conheça mais sobre o La Fuego, nossa missão de trazer sabores autênticos do México e nossa equipe dedicada.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        <div className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800">
          <h3 className="text-xl font-bold mb-4">Missão</h3>
          <p className="text-sm opacity-70 leading-relaxed">
            Trazer pratos coloridos, autênticos e contemporâneos, usando ingredientes de qualidade e técnicas criativas.
          </p>
        </div>

        <div className="bg-accent text-white p-8 rounded-3xl shadow-xl shadow-red-500/20 transform md:-translate-y-4">
          <h3 className="text-xl font-bold mb-4">Visão</h3>
          <p className="text-sm opacity-90 leading-relaxed">
            Ser referência em gastronomia mexicana urbana, com serviço ágil e espaço perfeito para reunir amigos e família.
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800">
          <h3 className="text-xl font-bold mb-4">Valores</h3>
          <p className="text-sm opacity-70 leading-relaxed">
            Requinte, hospitalidade, autenticidade e celebração de sabores intensos em cada detalhe.
          </p>
        </div>
      </section>

      <section className="mb-24 text-center">
        <h3 className="text-3xl font-black mb-4">Equipe</h3>
        <p className="opacity-60 mb-12">Chefs criativos, bartenders experientes e equipe dedicada para entregar uma experiência completa.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {equipe.map((membro, index) => (
            <div key={index} className="flex flex-col items-center group">
              <div className="w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-gray-100 dark:border-zinc-800 group-hover:border-accent transition-colors duration-300">
                <img 
                  src={membro.img} 
                  alt={membro.nome} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <strong className="text-xl font-bold">{membro.nome}</strong>
              <p className="text-sm opacity-60 mt-2 max-w-[200px]">{membro.cargo}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-zinc-900 p-10 rounded-[2.5rem] grid grid-cols-1 md:grid-cols-2 gap-12 border border-gray-100 dark:border-gray-800">
        <div>
          <h3 className="text-2xl font-bold mb-3">Localização</h3>
          <p className="opacity-70">Rua do Sabor, 123 – Centro. Aberto todos os dias com almoço, jantar e happy hour.</p>
        </div>
        <div className="flex flex-col items-start">
          <h3 className="text-2xl font-bold mb-3">Reservas</h3>
          <p className="opacity-70 mb-6">Faça sua reserva online e garanta mesa para o seu grupo nos melhores horários.</p>
          <Link 
            href="/reservas" 
            className="inline-block bg-foreground text-background px-6 py-3 rounded-xl font-bold hover:bg-accent hover:text-white transition-all active:scale-95"
          >
            Reservar Mesa
          </Link>
        </div>
      </section>
    </main>
  );
}