'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation'; // ADICIONADO: Para controle do botão de voltar

interface DiaGrafico {
  dia: string;
  data: string;
  valor: number;
  pedidos: number;
}

interface Semanal {
  ano: number;
  semana: number;
  inicio_semana: string;
  total_pedidos: number;
  faturamento: string;
}

interface DashboardDados {
  totalGeral: string | number;
  totalSemana: string | number;
  dadosGrafico: DiaGrafico[];
  historicoSemanas: Semanal[];
  statusMétricas: { status: string; qtd: number }[];
}

export default function AdmVendasDashboard() {
  const [dados, setDados] = useState<DashboardDados>({
    totalGeral: 0,
    totalSemana: 0,
    dadosGrafico: [],
    historicoSemanas: [],
    statusMétricas: []
  });

  // ADICIONADO: Estados de Controle de Acesso e Formulário Local
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [loginStatus, setLoginStatus] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const router = useRouter(); // ADICIONADO

  // ADICIONADO: Verifica sessão atual
  useEffect(() => {
    const adminStorage = sessionStorage.getItem('adminToken');
    if (adminStorage) {
      try {
        const admin = JSON.parse(adminStorage);
        if (admin.role === 'RESTRITO_ADMIN') {
          setIsAuthorized(true);
          fetchDashboard();
        }
      } catch (e) {
        sessionStorage.removeItem('adminToken');
      }
    }
    setAuthLoading(false);
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await fetch('/api/vendas');
      const data = await response.json();
      if (response.ok) {
        setDados(data);
      }
    } catch (error) {
      console.error("Erro ao carregar o dashboard:", error);
    }
  };

  // ADICIONADO: Autenticação ativa na própria página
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
        fetchDashboard();
      } else {
        setLoginStatus(`Erro: ${data.error || 'Credenciais inválidas.'}`);
      }
    } catch (error) {
      setLoginStatus('Erro de conexão com o servidor.');
    } finally {
      setLoginLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="animate-pulse text-zinc-400 font-bold tracking-widest">CARREGANDO SISTEMA...</p>
      </div>
    );
  }

  // ADICIONADO: Se não estiver autorizado, exibe o formulário sem mudar de página
  if (!isAuthorized) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <p className="uppercase tracking-[0.3em] text-red-500 text-xs font-bold">La Fuego</p>
            <h1 className="text-4xl font-black mt-2">Área Restrita</h1>
            <p className="text-zinc-400 mt-2 text-sm">Insira as credenciais administrativas para liberar as Vendas.</p>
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

  // DAQUI PARA BAIXO: Seu código original do dashboard por completo
  const maiorFaturamentoDiario = Math.max(...dados.dadosGrafico.map(d => d.valor), 1);
  const totalPedidosSeteDias = dados.dadosGrafico.reduce((acc, d) => acc + d.pedidos, 0);

  return (
    <main className="min-h-screen bg-black text-white px-6 py-28">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="uppercase tracking-[0.3em] text-red-500 text-xs font-bold">
              Analytics & Performance
            </p>
            <h1 className="text-5xl font-black mt-2">
              Dashboard de Vendas
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/adm_painel')}
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-5 py-2 rounded-xl text-sm font-semibold transition"
            >
              ← Voltar ao Painel
            </button>

            <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-xl text-xs text-zinc-400 font-mono">
              Atualizado em tempo real
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-3xl shadow-xl">
            <span className="text-zinc-500 font-bold uppercase text-xs tracking-wider">Faturamento (Últimos 7 dias)</span>
            <h2 className="text-3xl font-black text-emerald-400 mt-2">R$ {parseFloat(dados.totalSemana as string).toFixed(2).replace('.', ',')}</h2>
            <p className="text-zinc-600 text-xs mt-2">Volume financeiro acumulado na semana.</p>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-3xl shadow-xl">
            <span className="text-zinc-500 font-bold uppercase text-xs tracking-wider">Faturamento Histórico</span>
            <h2 className="text-3xl font-black text-red-500 mt-2">R$ {parseFloat(dados.totalGeral as string).toFixed(2).replace('.', ',')}</h2>
            <p className="text-zinc-600 text-xs mt-2">Soma bruta de todas as vendas do system.</p>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-3xl shadow-xl">
            <span className="text-zinc-500 font-bold uppercase text-xs tracking-wider">Pedidos Concluídos (7d)</span>
            <h2 className="text-3xl font-black text-blue-400 mt-2">{totalPedidosSeteDias} chamados</h2>
            <p className="text-zinc-600 text-xs mt-2">Média de {(totalPedidosSeteDias / 7).toFixed(1)} saídas de pratos por dia.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl">
            <div className="mb-6">
              <h3 className="text-lg font-black">Faturamento Diário</h3>
              <p className="text-xs text-zinc-500">Desempenho financeiro detalhado por dia da semana</p>
            </div>
            {dados.dadosGrafico.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-zinc-600 italic text-sm">Aguardando primeiros pedidos para gerar gráfico...</div>
            ) : (
              <div className="space-y-4">
                {dados.dadosGrafico.map((dia, idx) => {
                  const larguraPorcentagem = (dia.valor / maiorFaturamentoDiario) * 100;
                  return (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-2 rounded-2xl hover:bg-zinc-900/40 transition">
                      <div className="w-24 flex-shrink-0">
                        <span className="text-sm font-bold text-zinc-200 block">{dia.dia}</span>
                        <span className="text-[10px] font-mono text-zinc-500">{dia.data}</span>
                      </div>
                      <div className="flex-grow bg-zinc-900 h-6 rounded-xl overflow-hidden border border-zinc-800/60 relative flex items-center px-3">
                        <div style={{ width: `${Math.max(larguraPorcentagem, dia.valor > 0 ? 1 : 0)}%` }} className={`absolute left-0 top-0 bottom-0 transition-all duration-700 ${dia.valor > 0 ? 'bg-gradient-to-r from-red-600 to-amber-500 shadow-md shadow-red-600/20' : 'bg-zinc-800/40'}`} />
                        {dia.pedidos > 0 && <span className="relative z-10 text-[9px] font-black uppercase text-white/90 tracking-wider">{dia.pedidos} {dia.pedidos === 1 ? 'Pedido' : 'Pedidos'}</span>}
                      </div>
                      <div className="w-28 text-left sm:text-right flex-shrink-0">
                        <span className={`text-sm font-mono font-black ${dia.valor > 0 ? 'text-emerald-400' : 'text-zinc-600'}`}>R$ {dia.valor.toFixed(2).replace('.', ',')}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-black">Carga Operacional</h3>
              <p className="text-xs text-zinc-500">Divisão de pedidos por status no sistema</p>
            </div>
            <div className="my-6 space-y-4">
              {dados.statusMétricas.length === 0 ? (
                <p className="text-center text-sm text-zinc-600 py-10">Sem atividade recente.</p>
              ) : (
                dados.statusMétricas.map((st, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-zinc-400">{st.status}</span>
                      <span>{st.qtd}</span>
                    </div>
                    <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
                      <div className={`h-full rounded-full ${st.status === 'Entregue' ? 'bg-emerald-500' : st.status === 'Pendente' ? 'bg-amber-500' : st.status === 'Preparando' ? 'bg-blue-500' : 'bg-red-500'}`} style={{ width: `${Math.min((st.qtd / 50) * 100, 100)}%` }} />
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="bg-zinc-900/50 border border-zinc-900 p-3 rounded-2xl text-center text-[11px] text-zinc-500">Metas calculadas com base na capacidade máxima simultânea da cozinha.</div>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-zinc-800">
            <h3 className="text-xl font-black">Fechamento Consolidado Semanal</h3>
          </div>
          {dados.historicoSemanas.length === 0 ? (
            <div className="p-10 text-center text-zinc-500 italic text-sm">Nenhum dado financeiro gravado ainda.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-zinc-900">
                  <tr>
                    <th className="p-5 text-xs font-bold uppercase tracking-wider text-zinc-500">Ano / Código da Semana</th>
                    <th className="p-5 text-xs font-bold uppercase tracking-wider text-zinc-500">Iniciada em</th>
                    <th className="p-5 text-xs font-bold uppercase tracking-wider text-zinc-500">Volume de Pedidos</th>
                    <th className="p-5 text-xs font-bold uppercase tracking-wider text-zinc-500 text-right">Receita Bruta</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900">
                  {dados.historicoSemanas.map((item, index) => (
                    <tr key={index} className="hover:bg-zinc-900/20 transition">
                      <td className="p-5 font-mono text-sm text-zinc-300">{item.ano} - <span className="text-red-500 font-bold">Semana #{item.semana}</span></td>
                      <td className="p-5 text-sm font-medium text-zinc-400">{item.inicio_semana}</td>
                      <td className="p-5 text-sm"><span className="bg-zinc-900/80 px-3 py-1 rounded-full border border-zinc-800 text-zinc-300 font-semibold text-xs">{item.total_pedidos} vendas</span></td>
                      <td className="p-5 text-right font-black text-emerald-400 text-base">R$ {parseFloat(item.faturamento).toFixed(2).replace('.', ',')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}