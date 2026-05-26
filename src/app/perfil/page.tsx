'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function PerfilPage() {
  const [user, setUser] = useState<{ nome: string; email: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const logged = localStorage.getItem('usuarioLogado');
    if (!logged) {
      router.push('/login');
    } else {
      setUser(JSON.parse(logged));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('usuarioLogado');
    window.dispatchEvent(new Event('authChange'));
    router.push('/');
  };

  if (!user) return null;

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <section className="flex flex-col md:flex-row gap-8 items-start">

        <aside className="w-full md:w-1/3 space-y-6">
          <div className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800 text-center">
            <div className="w-24 h-24 bg-accent rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-red-500/20">
              {user.nome.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-2xl font-black">{user.nome}</h2>
            <p className="text-sm opacity-60 mb-6">{user.email || 'Cliente La Fuego'}</p>
            
            <button 
              onClick={handleLogout}
              className="w-full py-3 rounded-xl border border-red-500/20 text-red-500 font-bold hover:bg-red-500 hover:text-white transition-all text-sm"
            >
              Encerrar Sessão
            </button>
          </div>

          <div className="bg-zinc-900 p-6 rounded-[2rem] text-white">
            <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-4">Fidelidade</h4>
            <p className="text-2xl font-black">450 <span className="text-sm font-normal opacity-50">Pontos</span></p>
            <div className="w-full bg-zinc-800 h-2 rounded-full mt-4 overflow-hidden">
              <div className="bg-accent h-full w-[45%]"></div>
            </div>
            <p className="text-[10px] mt-2 opacity-50 italic">Faltam 550 pontos para ganhar um Taco Combo!</p>
          </div>
        </aside>

        <div className="flex-grow w-full space-y-8">

          <div className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Minhas Reservas</h3>
              <Link href="/reservas" className="text-xs text-accent font-bold hover:underline">Nova Reserva +</Link>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white dark:bg-black rounded-2xl border border-gray-100 dark:border-zinc-800">
                <div>
                  <p className="font-bold text-sm">Mesa para 4 pessoas</p>
                  <p className="text-xs opacity-50">15 de Maio às 20:30</p>
                </div>
                <span className="px-3 py-1 bg-yellow-500/10 text-yellow-600 text-[10px] font-bold rounded-full border border-yellow-500/20">
                  EM ANÁLISE
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800">
            <h3 className="text-xl font-bold mb-6">Pedidos Recentes</h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white dark:bg-black rounded-2xl border border-gray-100 dark:border-zinc-800">
                <div className="w-12 h-12 bg-gray-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center text-xl">🌮</div>
                <div className="flex-grow">
                  <p className="font-bold text-sm">Combo Tacos Al Pastor</p>
                  <p className="text-[10px] opacity-50">Finalizado em 10/04/2026</p>
                </div>
                <p className="font-bold text-sm text-accent">R$ 54,90</p>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white dark:bg-black rounded-2xl border border-gray-100 dark:border-zinc-800">
                <div className="w-12 h-12 bg-gray-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center text-xl">🍹</div>
                <div className="flex-grow">
                  <p className="font-bold text-sm">Margarita Classic + Nachos</p>
                  <p className="text-[10px] opacity-50">Finalizado em 02/04/2026</p>
                </div>
                <p className="font-bold text-sm text-accent">R$ 82,00</p>
              </div>
            </div>
            
            <button className="w-full mt-6 py-3 text-xs opacity-50 hover:opacity-100 transition-opacity font-bold uppercase tracking-widest">
              <Link href="/historico">Ver histórico completo</Link>
            </button>
          </div>

        </div>
      </section>
    </main>
  );
}