'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface ItemPedido {
  produto_nome: string;
  quantidade: number;
  preco_unitario: string;
}

interface Pedido {
  id: number;
  cliente_nome: string;
  cliente_email: string;
  total: string;
  status: string;
  criado_em: string;
  itens: ItemPedido[];
}

export default function AdmPedidosPage() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [pedidoExpandido, setPedidoExpandido] = useState<number | null>(null);
  const [status, setStatus] = useState('');
  
  // ADICIONADO: Estados de controle do acesso e formulário local integrado
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [loginStatus, setLoginStatus] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const router = useRouter();

  // ATUALIZADO: Verifica ativamente se há sessão válida, senão exige login na própria tela
  useEffect(() => {
    const adminStorage = sessionStorage.getItem('adminToken');
    if (adminStorage) {
      try {
        const admin = JSON.parse(adminStorage);
        if (admin.role === 'RESTRITO_ADMIN') {
          setIsAuthorized(true);
          fetchPedidos();
        }
      } catch (e) {
        sessionStorage.removeItem('adminToken');
      }
    }
    setAuthLoading(false);
  }, []);

  const fetchPedidos = async () => {
    try {
      const response = await fetch('/api/pedidos');
      const data = await response.json();

      if (response.ok) {
        setPedidos(data);
      } else {
        setStatus(`Erro ao carregar dados: ${data.error}`);
      }
    } catch (error) {
      console.log(error);
      setStatus('Erro de conexão ao buscar registros.');
    }
  };

  // ADICIONADO: Função para processar a validação local das credenciais
  const handleLocalLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginStatus('Verificando...');
    setLoginLoading(true);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login: usuario, senha }),
      });

      const data = await response.json();

      if (response.ok) {
        sessionStorage.setItem(
          'adminToken',
          JSON.stringify({ token: data.token || 'mock-token', role: 'RESTRITO_ADMIN' })
        );
        sessionStorage.setItem('user', JSON.stringify({ nome: 'juma', role: 'RESTRITO_ADMIN' }));
        
        setLoginStatus('');
        setIsAuthorized(true);
        fetchPedidos();
      } else {
        setLoginStatus(`Erro: ${data.error || 'Credenciais inválidas.'}`);
      }
    } catch (error) {
      setLoginStatus('Erro de conexão com o servidor.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleStatusChange = async (id: number, novoStatus: string) => {
    setStatus('Processando...');

    try {
      const response = await fetch('/api/pedidos', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, status: novoStatus }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus(`Pedido #${id} updated com sucesso!`);
        fetchPedidos();
      } else {
        setStatus(`Erro: ${data.error}`);
      }
    } catch (error) {
      console.log(error);
      setStatus('Erro de conexão ao salvar.');
    }
  };

  const getStatusStyle = (statusPedido: string) => {
    switch (statusPedido?.toLowerCase()) {
      case 'pendente': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'preparando': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'entregue': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'cancelado': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="animate-pulse text-zinc-400 font-bold tracking-widest">VERIFICANDO CREDENCIAIS ADM...</p>
      </div>
    );
  }

  // ADICIONADO: Trava com formulário local se não estiver autenticado na sessão atual
  if (!isAuthorized) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <p className="uppercase tracking-[0.3em] text-red-500 text-xs font-bold">La Fuego</p>
            <h1 className="text-4xl font-black mt-2">Área Restrita</h1>
            <p className="text-zinc-400 mt-2 text-sm">Insira as credenciais administrativas para liberar os Pedidos.</p>
          </div>

          {loginStatus && (
            <div className="mb-6 bg-zinc-900 border border-zinc-800 text-zinc-300 p-4 rounded-2xl text-sm text-center">
              {loginStatus}
            </div>
          )}

          <form onSubmit={handleLocalLogin} className="space-y-5">
            <input
              type="text"
              required
              placeholder="Usuário"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              className="w-full bg-black border border-zinc-800 p-4 rounded-2xl outline-none focus:border-red-500 transition text-zinc-200"
            />

            <input
              type="password"
              required
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full bg-black border border-zinc-800 p-4 rounded-2xl outline-none focus:border-red-500 transition text-zinc-200"
            />

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-red-600 hover:bg-red-700 disabled:bg-zinc-800 transition py-4 rounded-2xl font-bold tracking-widest uppercase text-sm"
            >
              {loginLoading ? 'Verificando...' : 'Desbloquear Painel'}
            </button>

            {/* BOTÃO ADICIONADO: Voltar para a Home/Painel Geral */}
            <button
              type="button"
              onClick={() => router.push('/')}
              className="w-full bg-transparent hover:bg-zinc-900 border border-zinc-800 text-zinc-400 transition py-3 rounded-2xl font-medium text-sm mt-2"
            >
              Voltar ao Início
            </button>
          </form>
        </div>
      </main>
    );
  }

  // DAQUI PARA BAIXO: Seu HTML e estrutura lógica originais totalmente preservados
  return (
    <main className="min-h-screen bg-black text-white px-6 py-28">
      <div className="max-w-7xl mx-auto">
        {/* TOPO */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
  <div>
    <p className="uppercase tracking-[0.3em] text-red-500 text-xs font-bold">
      Painel Administrativo
    </p>

    <h1 className="text-5xl font-black mt-2">
      Gerenciamento de Pedidos
    </h1>

    <p className="text-zinc-400 mt-3 max-w-2xl">
      Acompanhe as vendas, veja os itens comprados e atualize o andamento das entregas em tempo real.
    </p>
  </div>

  <div className="flex flex-wrap gap-3">
    <button
      onClick={() => router.push('/adm_painel')}
      className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-5 py-3 rounded-xl text-sm font-semibold transition"
    >
      ← Voltar ao Painel
    </button>

    <button
      onClick={() => {
        sessionStorage.removeItem('adminToken');
        sessionStorage.removeItem('user');
        router.push('/login');
      }}
      className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-xl text-sm font-semibold transition"
    >
      Sair
    </button>
  </div>
</div>

        {/* STATUS */}
        {status && (
          <div className="mb-6 bg-zinc-900 border border-zinc-800 text-zinc-300 p-4 rounded-2xl">
            {status}
          </div>
        )}

        {/* TABELA */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-zinc-800">
            <h2 className="text-2xl font-black">
              Lista de Pedidos
            </h2>
          </div>

          {pedidos.length === 0 ? (
            <div className="p-10 text-center text-zinc-500">
              Nenhum pedido encontrado.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-zinc-900">
                  <tr>
                    <th className="text-left p-5 text-sm font-bold text-zinc-400">ID</th>
                    <th className="text-left p-5 text-sm font-bold text-zinc-400">Cliente</th>
                    <th className="text-left p-5 text-sm font-bold text-zinc-400">Data</th>
                    <th className="text-left p-5 text-sm font-bold text-zinc-400">Total</th>
                    <th className="text-left p-5 text-sm font-bold text-zinc-400">Status</th>
                    <th className="text-left p-5 text-sm font-bold text-zinc-400">Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {pedidos.map((pedido) => [
                    /* Linha Principal do Pedido */
                    <tr
                      key={`main-${pedido.id}`}
                      className="border-t border-zinc-900 hover:bg-zinc-900/50 transition"
                    >
                      <td className="p-5 font-mono text-zinc-400">
                        #{pedido.id}
                      </td>

                      <td className="p-5">
                        <div className="font-semibold">{pedido.cliente_nome}</div>
                        <div className="text-xs text-zinc-500">{pedido.cliente_email}</div>
                      </td>

                      <td className="p-5 text-zinc-400">
                        {new Date(pedido.criado_em).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>

                      <td className="p-5 font-bold text-red-500">
                        R$ {parseFloat(pedido.total).toFixed(2)}
                      </td>

                      <td className="p-5">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(pedido.status)}`}>
                          {pedido.status}
                        </span>
                      </td>

                      <td className="p-5">
                        <div className="flex gap-3">
                          <select
                            value={pedido.status}
                            onChange={(e) => handleStatusChange(pedido.id, e.target.value)}
                            className="bg-black border border-zinc-800 rounded-xl p-2 text-sm font-bold outline-none focus:border-red-500 transition cursor-pointer text-zinc-200"
                          >
                            <option value="Pendente">Pendente</option>
                            <option value="Preparando">Preparando</option>
                            <option value="Entregue">Entregue</option>
                            <option value="Cancelado">Cancelado</option>
                          </select>

                          <button
                            onClick={() =>
                              setPedidoExpandido(pedidoExpandido === pedido.id ? null : pedido.id)
                            }
                            className="bg-amber-500 hover:bg-amber-600 transition px-4 py-2 rounded-xl text-sm font-bold text-black"
                          >
                            {pedidoExpandido === pedido.id ? 'Ocultar' : 'Ver Itens'}
                          </button>
                        </div>
                      </td>
                    </tr>,

                    /* Linha Expansível de Detalhes dos Itens */
                    pedidoExpandido === pedido.id && (
                      <tr key={`expand-${pedido.id}`} className="bg-zinc-900/30 border-t border-zinc-900">
                        <td colSpan={6} className="p-5">
                          <div className="bg-black/40 border border-zinc-800 rounded-2xl p-5 max-w-2xl">
                            <p className="text-red-500 text-xs font-bold uppercase tracking-widest mb-3">
                              Itens do Pedido #{pedido.id}
                            </p>
                            <div className="divide-y divide-zinc-900">
                              {Array.isArray(pedido.itens) && pedido.itens.length > 0 ? (
                                pedido.itens.map((item, idx) => (
                                  <div key={idx} className="py-2.5 flex justify-between items-center text-sm">
                                    <div className="text-zinc-200">
                                      <span className="font-bold text-red-500 mr-2">{item.quantidade}x</span>
                                      {item.produto_nome}
                                    </div>
                                    <span className="font-mono text-zinc-400">
                                      R$ {(parseFloat(item.preco_unitario) * item.quantidade).toFixed(2)}
                                    </span>
                                  </div>
                                ))
                              ) : (
                                <p className="text-zinc-500 text-sm py-2">Nenhum item encontrado.</p>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )
                  ])}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}