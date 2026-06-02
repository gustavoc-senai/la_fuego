'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdmLoginPage() {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Redireciona se já estiver logado
  useEffect(() => {
    const adminStorage = sessionStorage.getItem('adminToken');
    if (adminStorage) {
      try {
        const admin = JSON.parse(adminStorage);
        if (admin.role === 'RESTRITO_ADMIN') {
          router.replace('/adm_pedidos');
        }
      } catch (e) {
        sessionStorage.removeItem('adminToken');
      }
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Verificando...');
    setLoading(true);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          login: usuario, // CORRIGIDO: Enviando como 'login' para a API receber corretamente
          senha: senha 
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Salva a credencial administrativa para validação das travas de segurança
        sessionStorage.setItem(
          'adminToken',
          JSON.stringify({ token: data.token || 'mock-token', role: 'RESTRITO_ADMIN' })
        );
        setStatus('Acesso concedido! Redirecionando...');
        router.replace('/adm_pedidos');
      } else {
        setStatus(`Erro: ${data.error || 'Credenciais inválidas.'}`);
      }
    } catch (error) {
      console.log(error);
      setStatus('Erro de conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <p className="uppercase tracking-[0.3em] text-red-500 text-xs font-bold">La Fuego</p>
          <h1 className="text-4xl font-black mt-2">Área Restrita</h1>
          <p className="text-zinc-400 mt-2 text-sm">Insira suas credenciais administrativas.</p>
        </div>

        {status && (
          <div className="mb-6 bg-zinc-900 border border-zinc-800 text-zinc-300 p-4 rounded-2xl text-sm text-center">
            {status}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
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
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 disabled:bg-zinc-800 transition py-4 rounded-2xl font-bold tracking-widest uppercase text-sm"
          >
            {loading ? 'Processando...' : 'Entrar no Painel'}
          </button>
        </form>
      </div>
    </main>
  );
}