import Link from "next/link";
import Image from "next/image";

export default function DestaquePage() {
  const destaques = [
    { id: 1, nome: "Tacos al Pastor", desc: "Favorito da casa.", img: "/imagens/tacos al pastor.jpg" },
    { id: 2, nome: "Chiles en Nogada", desc: "A joia da coroa mexicana.", img: "/imagens/chiles en nogada.jpg" },
    { id: 3, nome: "Marguerita Mango", desc: "Refrescância tropical.", img: "/imagens/marguerita mango.jpg" },
  ];

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">

      <section className="text-center mb-16">
        <span className="text-accent uppercase tracking-widest text-xs font-bold italic">Pratos em destaque</span>
        <h2 className="text-4xl font-black mt-2">Os favoritos dos nossos clientes</h2>
        <p className="mt-4 opacity-70 max-w-2xl mx-auto">Conheça os pratos mais pedidos e as criações especiais do nosso chef.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {destaques.map((d) => (
          <div key={d.id} className="relative rounded-3xl overflow-hidden h-[450px] group shadow-xl">
            <img 
              src={d.img} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              alt={d.nome} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 text-white text-left">
              <span className="bg-accent w-10 h-10 rounded-full flex items-center justify-center font-bold mb-4 shadow-lg text-lg">
                {d.id}
              </span>
              <h3 className="text-2xl font-bold">{d.nome}</h3>
              <p className="text-sm opacity-80 mt-1">{d.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        <article className="rounded-3xl overflow-hidden bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800">
          <img src="/imagens/marguerita classica.jpg" alt="Marguerita" className="h-48 w-full object-cover" />
          <div className="p-6">
            <h3 className="text-lg font-bold">Marguerita Clássica</h3>
            <p className="text-sm opacity-70 mt-1">Tequila, limão, Cointreau e borda de sal.</p>
          </div>
        </article>

        <article className="rounded-3xl overflow-hidden bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-gray-800">
          <img src="/imagens/sobremesa.jpg" alt="Sobremesa" className="h-48 w-full object-cover" />
          <div className="p-6">
            <h3 className="text-lg font-bold">Sobremesa do chef</h3>
            <p className="text-sm opacity-70 mt-1">Churros crocantes com doce de leite e sorvete.</p>
          </div>
        </article>

        <article className="rounded-3xl overflow-hidden bg-accent text-white shadow-lg shadow-red-500/20">
          <img src="/imagens/novidade.webp" alt="Novidade" className="h-48 w-full object-cover" />
          <div className="p-6">
            <h3 className="text-lg font-bold italic underline decoration-2 underline-offset-4">Novidade</h3>
            <p className="text-sm opacity-90 mt-1">Taça frozen de hibisco com tequila e hortelã.</p>
          </div>
        </article>
      </section>

      <section className="py-16 border-t border-gray-100 dark:border-gray-800 text-center">
        <span className="text-accent uppercase tracking-widest text-[10px] font-bold">Opinião dos clientes</span>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-3xl italic relative">
            <p className="text-lg opacity-90">“Melhor comida mexicana da cidade. Ambiente alegre e atendimento impecável.”</p>
            <strong className="mt-4 block text-accent not-italic font-bold">— Mariana S.</strong>
          </div>
          <div className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-3xl italic">
            <p className="text-lg opacity-90">“O sabor das margaritas e dos tacos é simplesmente espetacular. Recomendo!”</p>
            <strong className="mt-4 block text-accent not-italic font-bold">— Paulo R.</strong>
          </div>
        </div>
      </section>
    </main>
  );
}