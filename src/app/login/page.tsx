'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  // ADICIONADO: Estado para controlar se clicou em cliente ou administrador
  const [tipoUsuario, setTipoUsuario] = useState<'CLIENTE' | 'RESTRITO_ADMIN'>('CLIENTE');
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem('usuarioLogado');
    if (user) {
      router.push('/'); 
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Faz a chamada para a sua rota de autenticação no banco de dados
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // ADICIONADO: Enviando o role (tipoUsuario) selecionado para a API
        body: JSON.stringify({ login, senha, role: tipoUsuario }),
      });

      const data = await response.json();

      if (!response.ok) {
        return alert(data.message || 'Erro ao realizar o login.');
      }

      // MODIFICADO: Redirecionamento e salvamento baseado no clique (Cliente ou Administrador)
      if (tipoUsuario === 'RESTRITO_ADMIN') {
        sessionStorage.setItem(
          'adminToken',
          JSON.stringify({ 
            token: data.token || 'mock-token', 
            role: 'RESTRITO_ADMIN',
            nome: data.user?.nome // ADICIONADO: Salva o nome vindo do banco para o painel ler
          })
        );
        alert('Login de Administrador realizado!');
        router.push('/adm_painel'); // CORRIGIDO: Agora entra direto no painel administrativo geral com os cards
      } else {
        // CORREÇÃO ORIGINAL: Alterado de data.user.usuario para data.user.nome
        localStorage.setItem(
          'usuarioLogado', 
          JSON.stringify({ nome: data.user.nome })
        );

        // Dispara o evento global para atualizar a Navbar/Header do seu app
        window.dispatchEvent(new Event('authChange'));
        
        router.push('/'); // Faz o login como cliente e acessa o site normal
      }
    } catch (error) {
      console.error('Erro ao conectar com a API de login:', error);
      alert('Erro ao conectar ao servidor.');
    }
  };

  return (
    <main className="max-w-md mx-auto px-6 py-20">
      <section className="text-center mb-10">
        <span className="text-accent uppercase tracking-widest text-xs font-bold italic">Acesse sua conta</span>
        <h2 className="text-4xl font-black mt-2">Login</h2>
        <p className="mt-4 opacity-70">Entre para acessar seu carrinho e pedidos.</p>
      </section>

      <div className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800 shadow-xl">
        
        {/* ADICIONADO: Seletores para o clique de Cliente ou Administrador */}
        <div className="grid grid-cols-2 gap-3 mb-6 bg-gray-200 dark:bg-black p-1.5 rounded-2xl border border-gray-300 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => setTipoUsuario('CLIENTE')}
            className={`py-3 rounded-xl font-bold text-sm transition-all ${
              tipoUsuario === 'CLIENTE'
                ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow-md'
                : 'text-gray-500 dark:text-zinc-400 hover:opacity-80'
            }`}
          >
            Cliente
          </button>
          <button
            type="button"
            onClick={() => setTipoUsuario('RESTRITO_ADMIN')}
            className={`py-3 rounded-xl font-bold text-sm transition-all ${
              tipoUsuario === 'RESTRITO_ADMIN'
                ? 'bg-accent text-white shadow-md shadow-red-500/10'
                : 'text-gray-500 dark:text-zinc-400 hover:opacity-80'
            }`}
          >
            Administrador
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold opacity-80 ml-2">Usuário ou e-mail</label>
            <input 
              type="text" 
              required 
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              placeholder="Digite seu usuário ou e-mail"
              className="p-4 rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-black outline-none focus:border-accent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold opacity-80 ml-2">Senha</label>
            <input 
              type="password" 
              required 
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
              className="p-4 rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-black outline-none focus:border-accent transition-all"
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-accent text-white py-4 rounded-2xl font-black text-lg hover:bg-red-700 active:scale-95 transition-all shadow-lg shadow-red-500/20"
          >
            Entrar
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <p className="opacity-60">
            Não tem conta? <Link href="/cadastro" className="text-accent font-bold hover:underline">Cadastre-se aqui</Link>
          </p>
        </div>
      </div>
    </main>
  );
}