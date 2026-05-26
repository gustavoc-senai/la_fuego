"use client";

import { useState } from "react";

const PRODUTOS = [
  { id: 1, tag: "Comida", nome: "Tacos al Pastor", preco: 39.90, desc: "Carne suculenta, abacaxi grelhado e guacamole fresco.", img: "/imagens/tacos al pastor.jpg" },
  { id: 2, tag: "Comida", nome: "Enchiladas de Frango", preco: 42.50, desc: "Roladas em molho vermelho e queijo gratinado.", img: "/imagens/enchiladas de frango.jpg" },
  { id: 3, tag: "Comida", nome: "Quesadilla de Queijo", preco: 28.00, desc: "Tortilla crocante com mistura de queijos e pico de gallo.", img: "/imagens/quesadilha de queijo.webp" },
  { id: 4, tag: "Comida", nome: "Burrito de Carne", preco: 34.90, desc: "Tortilla recheada com carne, arroz, feijão e queijo.", img: "/imagens/burrito.jpg" },
  { id: 5, tag: "Comida", nome: "Nachos La Fuego", preco: 29.90, desc: "Tortilla chips cobertos com queijo, jalapeños e guacamole.", img: "/imagens/nachos.jpg" },
  { id: 6, tag: "Comida", nome: "Chiles en Nogada", preco: 54.90, desc: "Pimentões recheados com mistura doce e molho cremoso de nozes.", img: "/imagens/chiles en nogada.jpg" },
  { id: 7, tag: "Comida", nome: "Tacos de Camarão", preco: 44.90, desc: "Camarões grelhados, repolho crocante e molho de chipotle.", img: "/imagens/tacos camarao.jpg" },
  { id: 8, tag: "Comida", nome: "Huevos Rancheros", preco: 24.90, desc: "Ovos fritos com tortilla, queijo e molho picante.", img: "/imagens/huevos rancheros.jpg" },
  { id: 9, tag: "Comida", nome: "Ceviche Mexicano", preco: 36.90, desc: "Peixe fresco marinado em limão com cebola roxa e coentro.", img: "/imagens/ceviche.jpg" },
  { id: 10, tag: "Bebida", nome: "Marguerita Clássica", preco: 26.00, desc: "Tequila, limão, Cointreau e borda de sal.", img: "/imagens/marguerita classica.jpg" },
  { id: 11, tag: "Bebida", nome: "Michelada La Fuego", preco: 24.50, desc: "Cerveja, suco de tomate, limão e especiarias picantes.", img: "/imagens/michelada la fuego.jpg" },
  { id: 12, tag: "Bebida", nome: "Água de Jamaica", preco: 14.90, desc: "Bebida fresca e aromática feita com hibisco.", img: "/imagens/agua de jamaica.jpg" },
  { id: 13, tag: "Bebida", nome: "Marguerita Mango", preco: 29.90, desc: "Tequila, purê de manga, limão e borda de pimenta.", img: "/imagens/marguerita mango.jpg" },
  { id: 14, tag: "Bebida", nome: "Novidade", preco: 39.90, desc: "Taça frozen de hibisco com tequila, hortelã e toque cítrico.", img: "/imagens/novidade.webp" },
  { id: 15, tag: "Bebida", nome: "Suco de Maracujá com Laranja", preco: 19.90, desc: "Suco natural de maracujá com laranja, refrescante e sem álcool.", img: "/imagens/suco maracuja.jpg" },
  { id: 16, tag: "Sobremesa", nome: "Paleta Mexicana", preco: 19.90, desc: "Sorvete artesanal em palito com sabores tradicionais.", img: "/imagens/paleta.jpg" },
  { id: 17, tag: "Sobremesa", nome: "Churros com Doce de Leite", preco: 24.90, desc: "Churros crocantes servidos com doce de leite cremoso.", img: "/imagens/churros.jpg" },
  { id: 18, tag: "Sobremesa", nome: "Alegria de Frutas", preco: 22.50, desc: "Salada de frutas frescas com toque de limão e hortelã.", img: "/imagens/alegria.jpg" },
  { id: 19, tag: "Sobremesa", nome: "Sobremesa do Chef", preco: 29.90, desc: "Criação exclusiva do chef com ingredientes sazonais.", img: "/imagens/sobremesa.jpg" },
  { id: 20, tag: "Sobremesa", nome: "Tacos Doce", preco: 27.90, desc: "Tortilla doce recheada com frutas e chocolate.", img: "/imagens/taco doce.jpg" },
  { id: 21, tag: "Sobremesa", nome: "Cocada Mexicana", preco: 19.90, desc: "Doce de coco cremoso com toque de canela.", img: "/imagens/cocada.jpg" },
];

export default function ProdutosPage() {
  const [adicionadoIds, setAdicionadoIds] = useState<number[]>([]);
  const [filtro, setFiltro] = useState("Todos");

  const produtosFiltrados =
    filtro === "Todos"
      ? PRODUTOS
      : PRODUTOS.filter((p) => p.tag === filtro);

  const adicionarAoCarrinho = (produto: any) => {
    const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");

    carrinho.push({
      ...produto,
      cartId: Date.now(),
    });

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    setAdicionadoIds((prev) => [...prev, produto.id]);

    setTimeout(() => {
      setAdicionadoIds((prev) =>
        prev.filter((id) => id !== produto.id)
      );
    }, 1500);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">

      <section className="text-center mb-16">
        <span className="text-accent uppercase tracking-[0.2em] text-[10px] font-bold italic">
          Nosso cardápio
        </span>

        <h2 className="text-4xl font-black mt-2">
          Pratos e bebidas deliciosos
        </h2>
      </section>

      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {["Todos", "Comida", "Bebida", "Sobremesa"].map((categoria) => (
          <button
            key={categoria}
            onClick={() => setFiltro(categoria)}
            className={`px-5 py-2 rounded-full font-bold transition-all duration-300 ${
              filtro === categoria
                ? "bg-accent text-white scale-105"
                : "bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700"
            }`}
          >
            {categoria}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {produtosFiltrados.map((p) => {
          const isAdicionado = adicionadoIds.includes(p.id);

          return (
            <article
              key={p.id}
              className="group border border-gray-100 dark:border-gray-800 p-4 rounded-3xl flex flex-col transition-all hover:-translate-y-1 hover:shadow-2xl"
            >
              <span className="text-[10px] font-bold text-accent uppercase mb-3">
                {p.tag}
              </span>

              <div className="overflow-hidden rounded-2xl mb-4 h-60">
                <img
                  src={p.img}
                  alt={p.nome}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <h3 className="text-xl font-bold">
                {p.nome}
              </h3>

              <p className="text-sm opacity-60 mt-2 flex-grow">
                {p.desc}
              </p>

              <div className="mt-6 flex items-center justify-between">
                <strong className="text-2xl font-black">
                  R$ {p.preco.toFixed(2).replace(".", ",")}
                </strong>

                <button
                  onClick={() => adicionarAoCarrinho(p)}
                  disabled={isAdicionado}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 active:scale-95 ${
                    isAdicionado
                      ? "bg-green-600 text-white"
                      : "bg-accent text-white hover:bg-red-700"
                  }`}
                >
                  {isAdicionado ? "✓ Adicionado" : "+ Carrinho"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}