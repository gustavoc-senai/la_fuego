'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CadastroPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    const { username, email, password, confirmPassword } = formData;
    
    if (password !== confirmPassword) {
      return alert('As senhas não coincidem.');
    }

    try {
      const response = await fetch('/api/cadastro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome: username,
          email: email,
          senha: password
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        return alert(data.message || 'Ocorreu um erro ao fazer o cadastro.');
      }

      localStorage.setItem('usuarioLogado', JSON.stringify({ nome: username }));
      window.dispatchEvent(new Event('authChange'));

      alert('Conta criada com sucesso!');
      router.push('/'); 
      
    } catch (error) {
      console.error('Erro ao conectar com a API:', error);
      alert('Erro ao conectar ao servidor. Verifique se o banco de dados está ligado.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="max-w-md mx-auto px-6 py-20">
      <section className="text-center mb-10">
        <span className="text-accent uppercase tracking-widest text-xs font-bold italic">Crie sua conta</span>
        <h2 className="text-4xl font-black mt-2">Cadastro</h2>
        <p className="mt-4 opacity-70">Junte-se à família La Fuego e aproveite sabores únicos.</p>
      </section>

      <div className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800 shadow-xl">
        <form onSubmit={handleSignup} className="space-y-5">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold opacity-60 ml-2 uppercase tracking-tighter">Usuário</label>
            <input 
              name="username"
              type="text" 
              required 
              onChange={handleChange}
              placeholder="Ex: Juanito"
              className="p-4 rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-black outline-none focus:border-accent transition-all text-sm"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold opacity-60 ml-2 uppercase tracking-tighter">E-mail</label>
            <input 
              name="email"
              type="email" 
              required 
              onChange={handleChange}
              placeholder="seu@email.com"
              className="p-4 rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-black outline-none focus:border-accent transition-all text-sm"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold opacity-60 ml-2 uppercase tracking-tighter">Senha</label>
            <input 
              name="password"
              type="password" 
              required 
              onChange={handleChange}
              placeholder="••••••••"
              className="p-4 rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-black outline-none focus:border-accent transition-all text-sm"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold opacity-60 ml-2 uppercase tracking-tighter">Confirmar Senha</label>
            <input 
              name="confirmPassword"
              type="password" 
              required 
              onChange={handleChange}
              placeholder="••••••••"
              className="p-4 rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-black outline-none focus:border-accent transition-all text-sm"
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-accent text-white py-4 rounded-2xl font-black text-lg hover:bg-red-700 active:scale-95 transition-all shadow-lg shadow-red-500/20 mt-4"
          >
            Criar Conta
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <p className="opacity-60">
            Já tem uma conta? <Link href="/login" className="text-accent font-bold hover:underline">Faça login</Link>
          </p>
        </div>
      </div>
    </main>
  );
}