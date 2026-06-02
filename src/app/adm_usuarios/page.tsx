'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Usuario {
  id: number;
  nome: string;
  email: string;
}

export default function AdmUsuarioPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
  });

  const [editingId, setEditingId] = useState<number | null>(null);
  const [status, setStatus] = useState('');
  
  // ADICIONADO: Estados de controle de acesso e formulário de login local integrado
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [loginStatus, setLoginStatus] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const router = useRouter();

  // ATUALIZADO: Trava de segurança integrada validando a sessão ativa localmente
  useEffect(() => {
    const adminStorage = sessionStorage.getItem('adminToken');
    if (adminStorage) {
      try {
        const admin = JSON.parse(adminStorage);
        if (admin.role === 'RESTRITO_ADMIN') {
          setIsAuthorized(true);
          fetchUsuarios();
        }
      } catch (e) {
        sessionStorage.removeItem('adminToken');
      }
    }
    setAuthLoading(false);
  }, []);

  const fetchUsuarios = async () => {
    try {
      const response = await fetch('/api/usuarios');
      const data = await response.json();

      if (response.ok) {
        setUsuarios(data);
      } else {
        setStatus(`Erro ao carregar dados: ${data.error}`);
      }
    } catch (error) {
      console.log(error);
      setStatus('Erro de conexão ao buscar registros.');
    }
  };

  // ADICIONADO: Função para autenticar o login direto por este painel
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
        fetchUsuarios();
      } else {
        setLoginStatus(`Erro: ${data.error || 'Credenciais inválidas.'}`);
      }
    } catch (error) {
      setLoginStatus('Erro de conexão com o servidor.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setStatus('Processando...');

    const method = editingId ? 'PUT' : 'POST';
    const dadosParaEnviar = editingId
      ? { id: editingId, ...formData }
      : formData;

    try {
      const response = await fetch('/api/usuarios', {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dadosParaEnviar),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus(
          editingId
            ? 'Registro updated com sucesso!'
            : 'Novo usuário adicionado!'
        );

        setFormData({
          nome: '',
          email: '',
        });

        setEditingId(null);
        fetchUsuarios();
      } else {
        setStatus(`Erro: ${data.error}`);
      }
    } catch (error) {
      console.log(error);
      setStatus('Erro de conexão ao salvar.');
    }
  };

  const handleEditClick = (usuario: Usuario) => {
    setEditingId(usuario.id);

    setFormData({
      nome: usuario.nome,
      email: usuario.email,
    });

    setStatus(`Editando registro #${usuario.id}`);
  };

  const handleDelete = async (id: number) => {
    const confirmar = confirm(
      'Tem certeza que deseja excluir este usuário?'
    );

    if (!confirmar) return;

    try {
      const response = await fetch('/api/usuarios', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('Usuário excluído com sucesso!');
        fetchUsuarios();

        if (editingId === id) {
          handleCancelEdit();
        }
      } else {
        setStatus(`Erro ao excluir: ${data.error}`);
      }
    } catch (error) {
      console.log(error);
      setStatus('Erro de conexão ao excluir.');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);

    setFormData({
      nome: '',
      email: '',
    });

    setStatus('');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="animate-pulse text-zinc-400 font-bold tracking-widest">VERIFICANDO CREDENCIAIS ADM...</p>
      </div>
    );
  }

  // ADICIONADO: Bloqueio visual com formulário caso não esteja logado
  if (!isAuthorized) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <p className="uppercase tracking-[0.3em] text-red-500 text-xs font-bold">La Fuego</p>
            <h1 className="text-4xl font-black mt-2">Área Restrita</h1>
            <p className="text-zinc-400 mt-2 text-sm">Insira as credenciais administrativas para liberar o Controle de Usuários.</p>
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
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-28">
      <div className="max-w-7xl mx-auto">
        {/* TOPO COM BOTÃO VOLTAR ADICIONADO */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-zinc-900">
          <div>
            <p className="uppercase tracking-[0.3em] text-red-500 text-xs font-bold">
              Painel Administrativo
            </p>
            <h1 className="text-5xl font-black mt-2">
              Controle de Usuários
            </h1>
            <p className="text-zinc-400 mt-3 max-w-2xl">
              Visualize, edite e exclua os usuários cadastrados no sistema.
            </p>
          </div>

          <Link
            href="/adm_painel"
            className="self-start md:self-center bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 px-6 py-3 rounded-2xl text-sm font-bold transition-all text-zinc-300 hover:text-white flex items-center gap-2"
          >
            &larr; Voltar ao Painel
          </Link>
        </div>

        {/* STATUS */}
        {status && (
          <div className="mb-6 bg-zinc-900 border border-zinc-800 text-zinc-300 p-4 rounded-2xl">
            {status}
          </div>
        )}

        {/* FORM DE EDIÇÃO */}
        {editingId && (
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 mb-10 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-red-500 text-sm font-bold uppercase">
                  Editando
                </p>
                <h2 className="text-3xl font-black">
                  Registro #{editingId}
                </h2>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <input
                type="text"
                required
                placeholder="Nome"
                value={formData.nome}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    nome: e.target.value,
                  })
                }
                className="w-full bg-black border border-zinc-800 p-4 rounded-2xl outline-none focus:border-red-500 transition"
              />

              <input
                type="email"
                required
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                className="w-full bg-black border border-zinc-800 p-4 rounded-2xl outline-none focus:border-red-500 transition"
              />

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-2xl font-bold"
                >
                  Salvar Alterações
                </button>

                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-zinc-800 hover:bg-zinc-700 transition px-6 py-3 rounded-2xl font-bold"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TABELA */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-zinc-800">
            <h2 className="text-2xl font-black">
              Lista de Usuários
            </h2>
          </div>

          {usuarios.length === 0 ? (
            <div className="p-10 text-center text-zinc-500">
              Nenhum usuário encontrado.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-zinc-900">
                  <tr>
                    <th className="text-left p-5 text-sm font-bold text-zinc-400">ID</th>
                    <th className="text-left p-5 text-sm font-bold text-zinc-400">Nome</th>
                    <th className="text-left p-5 text-sm font-bold text-zinc-400">Email</th>
                    <th className="text-left p-5 text-sm font-bold text-zinc-400">Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {usuarios.map((usuario) => (
                    <tr
                      key={usuario.id}
                      className="border-t border-zinc-900 hover:bg-zinc-900/50 transition"
                    >
                      <td className="p-5 font-mono text-zinc-400">
                        #{usuario.id}
                      </td>

                      <td className="p-5 font-semibold">
                        {usuario.nome}
                      </td>

                      <td className="p-5 text-zinc-400">
                        {usuario.email}
                      </td>

                      <td className="p-5">
                        <div className="flex gap-3">
                          <button
                            onClick={() =>
                              handleEditClick(usuario)
                            }
                            className="bg-amber-500 hover:bg-amber-600 transition px-4 py-2 rounded-xl text-sm font-bold"
                          >
                            Editar
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(usuario.id)
                            }
                            className="bg-red-600 hover:bg-red-700 transition px-4 py-2 rounded-xl text-sm font-bold"
                          >
                            Excluir
                          </button>
                        </div>
                      </td>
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