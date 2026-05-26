"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function HistoricoPage() {
  const [pedidos, setPedidos] = useState<any[]>([]);

  useEffect(() => {
  const usuario = JSON.parse(
    localStorage.getItem("usuarioLogado") || "{}"
  );

  if (!usuario.nome && !usuario.email) return;

  const identificador = usuario.email || usuario.nome;

  const pedidos = JSON.parse(
    localStorage.getItem(`historicoPedidos_${identificador}`) || "[]"
  );

  setPedidos(pedidos);
}, []);

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">

      <section className="text-center mb-14">
        <span className="text-accent uppercase tracking-widest text-xs font-bold italic">
          Seus pedidos
        </span>

        <h1 className="text-4xl font-black mt-2">
          Histórico de Pedidos
        </h1>
      </section>

      {pedidos.length === 0 ? (
        <div className="text-center border-2 border-dashed border-gray-200 dark:border-zinc-800 rounded-3xl py-20">
          <p className="opacity-50 italic mb-6">
            Você ainda não fez nenhum pedido...
          </p>

          <Link
            href="/produtos"
            className="bg-accent text-white px-6 py-3 rounded-xl font-bold"
          >
            Ver Cardápio
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {pedidos.map((pedido) => (
            <div
              key={pedido.id}
              className="bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl p-6"
            >

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

                <div>
                  <p className="text-sm opacity-50">
                    Pedido #{pedido.id}
                  </p>

                  <h2 className="text-2xl font-black">
                    R$ {pedido.total.toFixed(2).replace(".", ",")}
                  </h2>
                </div>

                <div className="flex gap-3 flex-wrap">

                  <span className="bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400 px-4 py-2 rounded-full text-xs font-bold">
                    {pedido.status}
                  </span>

                  <span className="bg-gray-200 dark:bg-zinc-800 px-4 py-2 rounded-full text-xs font-bold">
                    {pedido.pagamento}
                  </span>

                </div>
              </div>

              <p className="text-sm opacity-50 mb-6">
                {pedido.data}
              </p>

              <div className="space-y-4">
                {pedido.itens.map((item: any) => (
                  <div
                    key={item.cartId}
                    className="flex items-center gap-4 bg-white dark:bg-black p-4 rounded-2xl"
                  >
                    <img
                      src={item.img}
                      alt={item.nome}
                      className="w-20 h-20 rounded-xl object-cover"
                    />

                    <div className="flex-grow">
                      <h4 className="font-bold">
                        {item.nome}
                      </h4>

                      <p className="text-sm opacity-60">
                        {item.desc}
                      </p>
                    </div>

                    <strong className="text-accent">
                      R$ {item.preco.toFixed(2).replace(".", ",")}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}