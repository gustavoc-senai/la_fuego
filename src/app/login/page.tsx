'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem('usuarioLogado');
    if (user) {
      router.push('/'); 
    }
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const usuariosCadastrados = JSON.parse(localStorage.getItem('usuarios') || '[]');

    const usuarioEncontrado = usuariosCadastrados.find(
      (u: any) => (u.email === login || u.nome === login) && u.senha === senha
    );

    if (usuarioEncontrado || (login === 'admin' && senha === 'admin')) {
      const userData = usuarioEncontrado || { nome: login };
      localStorage.setItem('usuarioLogado', JSON.stringify(userData));

      window.dispatchEvent(new Event('authChange'));
      
      router.push('/'); 
    } else {
      alert('Usuário ou senha inválidos.');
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
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold opacity-80 ml-2">Usuário ou e-mail</label>
            <input 
              type="text" 
              required 
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              placeholder="Digite seu usuário"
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