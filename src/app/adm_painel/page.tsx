'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdmPainelPage() {
  const [authLoading, setAuthLoading] = useState(true);
  const [adminName, setAdminName] = useState('Administrador');
  const router = useRouter();

  // Trava de segurança integrada padrão do seu sistema
  useEffect(() => {
    const adminStorage = sessionStorage.getItem('adminToken');
    
    if (!adminStorage) {
      router.push('/login'); // Ajuste aqui caso sua rota de login seja diferente
      return;
    }

    try {
      const admin = JSON.parse(adminStorage);

      if (admin.role !== 'RESTRITO_ADMIN') {
        sessionStorage.removeItem('adminToken');
        router.push('/login');
        return;
      }

      // Tenta pegar o nome do administrador logado na API para dar boas-vindas
      // Se você guardou o nome no sessionStorage junto com o token, o recuperamos aqui
      if (admin.nome) {
        setAdminName(admin.nome);
      }
    } catch (e) {
      router.push('/login');
      return;
    }

    setAuthLoading(false);
  }, [router]);

  // Função simples de Logout para limpar a sessão administrativa
  const handleLogout = () => {
    sessionStorage.removeItem('adminToken');
    router.push('/login');
  };

  // Renderização de bloqueio enquanto valida o admin
  if (authLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="animate-pulse text-zinc-400 font-bold tracking-widest">
          VERIFICANDO CREDENCIAIS ADM...
        </p>
      </div>
    );
  }

  // Painel Administrativo Geral
  return (
    <main className="min-h-screen bg-black text-white px-6 py-28">
      <div className="max-w-6xl mx-auto">
        
        {/* CABEÇALHO DO PAINEL */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-900 pb-10 mb-12 gap-6">
          <div>
            <p className="uppercase tracking-[0.3em] text-accent text-xs font-bold">
              Painel de Controle Geral
            </p>
            <h1 className="text-5xl font-black mt-2">
              Olá, <span className="text-accent">{adminName}</span>
            </h1>
            <p className="text-zinc-400 mt-2">
              Selecione uma das seções abaixo para gerenciar a plataforma <strong>La Fuego</strong>.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="self-start md:self-center bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-6 py-3 rounded-2xl text-sm font-bold transition-all text-zinc-300"
          >
            Sair do Painel
          </button>
        </div>

        {/* LINKS EM FORMATO DE GRID CARD */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* LINK: ADM VENDAS */}
          <Link 
            href="/adm_vendas" 
            className="group bg-zinc-950 border border-zinc-900 hover:border-zinc-800 p-8 rounded-[2rem] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[200px]"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-xl group-hover:bg-accent group-hover:text-white transition-all">
                📊
              </div>
              <h2 className="text-2xl font-black mt-6 group-hover:text-accent transition-all">Vendas</h2>
              <p className="text-sm text-zinc-400 mt-2">
                Monitore os relatórios financeiros, faturamento e taxas de conversão.
              </p>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 group-hover:text-white mt-6 flex items-center gap-1">
              Acessar Módulo &rarr;
            </span>
          </Link>

          {/* LINK: ADM USUARIOS */}
          <Link 
            href="/adm_usuarios" 
            className="group bg-zinc-950 border border-zinc-900 hover:border-zinc-800 p-8 rounded-[2rem] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[200px]"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-xl group-hover:bg-accent group-hover:text-white transition-all">
                👥
              </div>
              <h2 className="text-2xl font-black mt-6 group-hover:text-accent transition-all">Usuários</h2>
              <p className="text-sm text-zinc-400 mt-2">
                Gerencie contas, visualize cadastros de clientes e controle permissões.
              </p>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 group-hover:text-white mt-6 flex items-center gap-1">
              Acessar Módulo &rarr;
            </span>
          </Link>

          {/* LINK: ADM CONTATOS */}
          <Link 
            href="/adm_contatos" 
            className="group bg-zinc-950 border border-zinc-900 hover:border-zinc-800 p-8 rounded-[2rem] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[200px]"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-xl group-hover:bg-accent group-hover:text-white transition-all">
                ✉️
              </div>
              <h2 className="text-2xl font-black mt-6 group-hover:text-accent transition-all">Contatos</h2>
              <p className="text-sm text-zinc-400 mt-2">
                Visualize mensagens recebidas, feedbacks, dúvidas e solicitações de suporte.
              </p>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 group-hover:text-white mt-6 flex items-center gap-1">
              Acessar Módulo &rarr;
            </span>
          </Link>

          {/* LINK: ADM PEDIDOS */}
          <Link 
            href="/adm_pedidos" 
            className="group bg-zinc-950 border border-zinc-900 hover:border-zinc-800 p-8 rounded-[2rem] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[200px]"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-xl group-hover:bg-accent group-hover:text-white transition-all">
                📦
              </div>
              <h2 className="text-2xl font-black mt-6 group-hover:text-accent transition-all">Pedidos</h2>
              <p className="text-sm text-zinc-400 mt-2">
                Acompanhe o status das entregas, histórico de compras e alterações de status.
              </p>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 group-hover:text-white mt-6 flex items-center gap-1">
              Acessar Módulo &rarr;
            </span>
          </Link>
          
          {/* Card: ADM RESERVAS */}
          <Link href="/adm_reservas" className="group bg-zinc-950 border border-zinc-900 hover:border-zinc-800 p-6 rounded-[2rem] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[190px] shadow-xl">
            <div>
                <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-lg group-hover:bg-accent transition-all">
                📅
                </div>
                <h2 className="text-xl font-black mt-4 group-hover:text-accent transition-all">Reservas</h2>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                Controle o mapa de mesas, horários agendados e tipos de mesa (VIP, Janela, etc).
                </p>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 group-hover:text-white mt-4 flex items-center gap-1">
                Gerenciar Reservas &rarr;
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}