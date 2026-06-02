'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CarrinhoPage() {
  const [itens, setItens] = useState<any[]>([]);
  const [pagamento, setPagamento] = useState('');
  const [precisaTroco, setPrecisaTroco] = useState('');
  const router = useRouter();

  useEffect(() => {
    const salvo = JSON.parse(localStorage.getItem('carrinho') || '[]');
    setItens(salvo);
  }, []);

  const total = itens.reduce((acc, item) => acc + item.preco, 0);

  const removerItem = (cartId: number) => {
    const novoCarrinho = itens.filter(item => item.cartId !== cartId);
    setItens(novoCarrinho);
    localStorage.setItem('carrinho', JSON.stringify(novoCarrinho));
  };

  const finalizarPedido = async () => {
    if (itens.length === 0) return alert("Seu carrinho está vazio!");
    if (!pagamento) return alert("Selecione uma forma de pagamento.");

    const usuario = JSON.parse(
      localStorage.getItem("usuarioLogado") || "{}"
    );

    // Validação de segurança: Exige e-mail ou nome para registrar o cliente no banco
    if (!usuario.nome) {
      return alert("Faça login para finalizar o pedido.");
    }

    // Se no login vc não salvou o email, usamos um email padrão temporário baseado no nome 
    // para preencher a restrição do banco de dados (NOT NULL)
    const emailCliente = usuario.email || `${usuario.nome.toLowerCase().replace(/\s+/g, '')}@lafuego.com`;

    try {
      // ENVIA PARA A NOSSA ROTA QUE SE CONECTA AO MYSQL
      const response = await fetch('/api/pedidos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cliente_nome: usuario.nome,
          cliente_email: emailCliente,
          total: total,
          itens: itens // Envia a lista de produtos do carrinho
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        return alert(data.message || 'Erro ao processar o seu pedido.');
      }

      // Mantém o histórico no localStorage por capricho do histórico do cliente
      const identificador = emailCliente || usuario.nome;
      const chavePedidos = `historicoPedidos_${identificador}`;
      const pedidosAntigos = JSON.parse(localStorage.getItem(chavePedidos) || "[]");
      
      const novoPedidoLocal = {
        id: data.pedidoId || Date.now(),
        data: new Date().toLocaleString("pt-BR"),
        pagamento,
        status: "Pendente",
        total,
        itens,
      };
      
      pedidosAntigos.unshift(novoPedidoLocal);
      localStorage.setItem(chavePedidos, JSON.stringify(pedidosAntigos));

      alert(`Pedido enviado para a cozinha! Sucesso! Total: R$ ${total.toFixed(2).replace(".", ",")}`);

      // Limpa o carrinho
      localStorage.removeItem("carrinho");
      setItens([]);
      router.push('/'); // Redireciona para a home

    } catch (error) {
      console.error('Erro ao conectar com a API:', error);
      alert('Erro de conexão ao enviar o pedido.');
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <section className="text-center mb-12">
        <span className="text-accent uppercase tracking-widest text-xs font-bold italic">Seu pedido</span>
        <h2 className="text-4xl font-black mt-2">Carrinho de compras</h2>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-4">
          {itens.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-gray-100 dark:border-zinc-800 rounded-3xl">
              <p className="opacity-50 italic mb-6">Seu carrinho está vazio...</p>
              <Link href="/produtos" className="bg-accent text-white px-6 py-3 rounded-xl font-bold">Ver Menu</Link>
            </div>
          ) : (
            itens.map((item) => (
              <div key={item.cartId} className="flex items-center gap-4 bg-gray-50 dark:bg-zinc-900 p-4 rounded-2xl border border-gray-100 dark:border-zinc-800">
                <img src={item.img} alt={item.nome} className="w-20 h-20 object-cover rounded-xl" />
                <div className="flex-grow">
                  <h4 className="font-bold text-lg">{item.nome}</h4>
                  <p className="text-accent font-black text-sm">R$ {item.preco.toFixed(2).replace('.', ',')}</p>
                </div>
                <button onClick={() => removerItem(item.cartId)} className="text-gray-400 hover:text-red-500 p-2">✕</button>
              </div>
            ))
          )}
        </div>

        <aside className="bg-gray-50 dark:bg-zinc-900 p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 h-fit">
          <h3 className="text-xl font-bold mb-6">Pagamento</h3>
          
          <div className="space-y-3 mb-8">
            {['Cartão', 'Pix', 'Dinheiro'].map((opção) => (
              <label key={opção} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${pagamento === opção ? 'border-accent bg-red-50 dark:bg-red-950/20' : 'border-gray-200 dark:border-zinc-700'}`}>
                <input type="radio" name="payment" value={opção} onChange={(e) => setPagamento(e.target.value)} className="accent-accent" />
                <span className="text-sm font-bold">{opção}</span>
              </label>
            ))}
          </div>

          <div className="mb-8 animate-in fade-in slide-in-from-top-2 duration-300">
            {pagamento === 'Cartão' && (
              <div className="space-y-3 p-4 bg-white dark:bg-black rounded-2xl border border-gray-100 dark:border-zinc-800">
                <input type="text" placeholder="Número do Cartão" className="w-full p-3 rounded-lg border dark:bg-zinc-900 outline-none focus:border-accent text-sm" />
                <div className="flex gap-2">
                  <input type="text" placeholder="Validade" className="w-1/2 p-3 rounded-lg border dark:bg-zinc-900 outline-none text-sm" />
                  <input type="text" placeholder="CVV" className="w-1/2 p-3 rounded-lg border dark:bg-zinc-900 outline-none text-sm" />
                </div>
              </div>
            )}

            {pagamento === 'Pix' && (
              <div className="text-center p-6 bg-white dark:bg-black rounded-2xl border border-gray-100 dark:border-zinc-800">
                <p className="text-[10px] uppercase font-bold text-accent mb-3">Escaneie o QR Code abaixo</p>
                <div className="bg-gray-100 w-32 h-32 mx-auto rounded-lg flex items-center justify-center border-2 border-black">
                  <span className="text-4xl">🏁</span> 
                </div>
                <p className="text-[10px] mt-3 opacity-50">O pedido será liberado após a confirmação.</p>
              </div>
            )}

            {pagamento === 'Dinheiro' && (
              <div className="p-4 bg-white dark:bg-black rounded-2xl border border-gray-100 dark:border-zinc-800">
                <p className="text-sm font-bold mb-3">Precisa de troco?</p>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="troco" onChange={() => setPrecisaTroco('nao')} className="accent-accent" /> Não
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="troco" onChange={() => setPrecisaTroco('sim')} className="accent-accent" /> Sim
                  </label>
                </div>
                {precisaTroco === 'sim' && (
                  <input type="text" placeholder="Troco para quanto?" className="w-full mt-3 p-3 rounded-lg border dark:bg-zinc-900 outline-none focus:border-accent text-sm" />
                )}
              </div>
            )}
          </div>

          <div className="pt-6 border-t border-gray-200 dark:border-zinc-700">
            <div className="flex justify-between items-end mb-6">
              <span className="text-sm opacity-60">Total:</span>
              <span className="text-2xl font-black text-accent">R$ {total.toFixed(2).replace('.', ',')}</span>
            </div>
            <button 
              onClick={finalizarPedido}
              disabled={itens.length === 0 || !pagamento}
              className="w-full bg-accent text-white py-4 rounded-2xl font-black hover:bg-red-700 active:scale-95 disabled:opacity-30 transition-all"
            >
              Finalizar Pedido
            </button>
          </div>
        </aside>
      </section>
    </main>
  );
}