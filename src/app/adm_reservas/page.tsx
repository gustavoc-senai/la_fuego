'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Reserva {
  id: number;
  nomeCompleto: string;
  email: string;
  telefone: string;
  numeroPessoas: number;
  dataReserva: string;
  horarioReserva: string;
  tipoMesa: string;
  observacaoEspecial: string;
}

export default function AdmReservasPage() {

  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [status, setStatus] = useState('');

  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');

  const [loginStatus, setLoginStatus] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const router = useRouter();

  useEffect(() => {

    const adminStorage = sessionStorage.getItem('adminToken');

    if (adminStorage) {

      try {

        const admin = JSON.parse(adminStorage);

        if (admin.role === 'RESTRITO_ADMIN') {
          setIsAuthorized(true);
          fetchReservas();
        }

      } catch (error) {

        sessionStorage.removeItem('adminToken');

      }
    }

    setAuthLoading(false);

  }, []);

  const fetchReservas = async () => {

    try {

      const response = await fetch('/api/reserva');

      const data = await response.json();

      if (response.ok) {

        setReservas(data);

      } else {

        setStatus(data.error || 'Erro ao carregar reservas.');

      }

    } catch (error) {

      console.log(error);

      setStatus('Erro de conexão com o servidor.');

    }
  };

  const handleLocalLogin = async (e: React.FormEvent) => {

    e.preventDefault();

    setLoginLoading(true);
    setLoginStatus('Verificando...');

    try {

      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          login: usuario,
          senha,
        }),
      });

      const data = await response.json();

      if (!response.ok) {

        setLoginStatus(data.error || 'Credenciais inválidas.');
        return;

      }

      sessionStorage.setItem(
        'adminToken',
        JSON.stringify({
          token: data.token || 'mock-token',
          role: 'RESTRITO_ADMIN',
        })
      );

      sessionStorage.setItem(
        'user',
        JSON.stringify({
          nome: usuario,
          role: 'RESTRITO_ADMIN',
        })
      );

      setIsAuthorized(true);

      setLoginStatus('');

      fetchReservas();

    } catch (error) {

      console.log(error);

      setLoginStatus('Erro de conexão com o servidor.');

    } finally {

      setLoginLoading(false);

    }
  };

  const handleDelete = async (id: number) => {

    const confirmar = confirm(
      'Deseja realmente excluir esta reserva?'
    );

    if (!confirmar) return;

    try {

      const response = await fetch('/api/reserva', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (!response.ok) {

        setStatus(data.error || 'Erro ao excluir.');
        return;

      }

      setStatus('Reserva removida com sucesso.');

      fetchReservas();

    } catch (error) {

      console.log(error);

      setStatus('Erro de conexão ao excluir reserva.');

    }
  };

  if (authLoading) {

    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="animate-pulse text-zinc-400 font-bold tracking-widest">
          VERIFICANDO CREDENCIAIS...
        </p>
      </div>
    );
  }

  if (!isAuthorized) {

    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">

        <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-8 shadow-2xl">

          <div className="text-center mb-8">

            <p className="uppercase tracking-[0.3em] text-red-500 text-xs font-bold">
              La Fuego
            </p>

            <h1 className="text-4xl font-black mt-2">
              Área Restrita
            </h1>

            <p className="text-zinc-400 mt-2 text-sm">
              Faça login para acessar as reservas.
            </p>

          </div>

          {loginStatus && (
            <div className="mb-6 bg-zinc-900 border border-zinc-800 text-zinc-300 p-4 rounded-2xl text-sm text-center">
              {loginStatus}
            </div>
          )}

          <form
            onSubmit={handleLocalLogin}
            className="space-y-5"
          >

            <input
              type="text"
              placeholder="Usuário"
              required
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              className="w-full bg-black border border-zinc-800 p-4 rounded-2xl outline-none focus:border-red-500"
            />

            <input
              type="password"
              placeholder="Senha"
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full bg-black border border-zinc-800 p-4 rounded-2xl outline-none focus:border-red-500"
            />

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-red-600 hover:bg-red-700 transition py-4 rounded-2xl font-bold"
            >
              {loginLoading
                ? 'Verificando...'
                : 'Entrar'}
            </button>

            <button
              type="button"
              onClick={() => router.push('/adm_painel')}
              className="w-full border border-zinc-800 py-3 rounded-2xl text-zinc-400 hover:bg-zinc-900"
            >
              Voltar
            </button>

          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-28">

      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-10 border-b border-zinc-900 pb-6">

          <div>

            <p className="uppercase tracking-[0.3em] text-red-500 text-xs font-bold">
              La Fuego Admin
            </p>

            <h1 className="text-5xl font-black mt-2">
              Reservas
            </h1>

          </div>

          <Link
            href="/adm_painel"
            className="bg-zinc-900 px-6 py-3 rounded-2xl"
          >
            Voltar
          </Link>

        </div>

        {status && (
          <div className="mb-6 bg-zinc-900 border border-zinc-800 p-4 rounded-2xl">
            {status}
          </div>
        )}

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden">

          <table className="w-full">

            <thead className="bg-zinc-900 text-zinc-400 uppercase text-xs">

              <tr>
                <th className="p-5 text-left">Cliente</th>
                <th className="p-5 text-left">Data</th>
                <th className="p-5 text-left">Pessoas</th>
                <th className="p-5 text-left">Mesa</th>
                <th className="p-5 text-left">Observação</th>
                <th className="p-5 text-left">Ações</th>
              </tr>

            </thead>

            <tbody>

              {reservas.map((reserva) => (

                <tr
                  key={reserva.id}
                  className="border-t border-zinc-900 hover:bg-zinc-900/40"
                >

                  <td className="p-5">
                    <div className="font-bold">
                      {reserva.nomeCompleto}
                    </div>

                    <div className="text-xs text-zinc-500">
                      {reserva.telefone}
                    </div>
                  </td>

                  <td className="p-5">

                    <div>
                      {new Date(
                        reserva.dataReserva
                      ).toLocaleDateString('pt-BR')}
                    </div>

                    <div className="text-xs text-zinc-500">
                      {reserva.horarioReserva}
                    </div>

                  </td>

                  <td className="p-5 font-bold text-red-500">
                    {reserva.numeroPessoas}
                  </td>

                  <td className="p-5">
                    {reserva.tipoMesa}
                  </td>

                  <td className="p-5 text-sm text-zinc-400 italic">
                    {reserva.observacaoEspecial || '---'}
                  </td>

                  <td className="p-5">

                    <button
                      onClick={() =>
                        handleDelete(reserva.id)
                      }
                      className="text-red-500 hover:text-red-400 text-sm font-bold"
                    >
                      Excluir
                    </button>

                  </td>

                </tr>
              ))}

            </tbody>
          </table>

          {reservas.length === 0 && (
            <div className="p-10 text-center text-zinc-500">
              Nenhuma reserva encontrada.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}