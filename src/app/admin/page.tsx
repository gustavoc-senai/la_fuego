'use client';

import { useState, useEffect } from 'react';

interface Contato {
  id: number;
  nome: string;
  email: string;
  mensagem: string;
}

export default function AdminPage() {

  const [contatos, setContatos] = useState<Contato[]>([]);

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: '',
  });

  const [editingId, setEditingId] = useState<number | null>(null);

  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchContatos();
  }, []);

  const fetchContatos = async () => {

    try {

      const response = await fetch('/api/contato');

      const data = await response.json();

      if (response.ok) {

        setContatos(data);

      } else {

        setStatus(`Erro ao carregar dados: ${data.error}`);

      }

    } catch (error) {

      console.log(error);

      setStatus('Erro de conexão ao buscar registros.');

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

      const response = await fetch('/api/contato', {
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
            ? 'Registro atualizado com sucesso!'
            : 'Novo contato adicionado!'
        );

        setFormData({
          nome: '',
          email: '',
          mensagem: '',
        });

        setEditingId(null);

        fetchContatos();

      } else {

        setStatus(`Erro: ${data.error}`);

      }

    } catch (error) {

      console.log(error);

      setStatus('Erro de conexão ao salvar.');

    }
  };

  const handleEditClick = (contato: Contato) => {

    setEditingId(contato.id);

    setFormData({
      nome: contato.nome,
      email: contato.email,
      mensagem: contato.mensagem || '',
    });

    setStatus(`Editando registro #${contato.id}`);
  };

  const handleDelete = async (id: number) => {

    const confirmar = confirm(
      'Tem certeza que deseja excluir este contato?'
    );

    if (!confirmar) return;

    try {

      const response = await fetch('/api/contato', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (response.ok) {

        setStatus('Contato excluído com sucesso!');

        fetchContatos();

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
      mensagem: '',
    });

    setStatus('');
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-28">

      <div className="max-w-7xl mx-auto">

        {/* TOPO */}
        <div className="mb-10">

          <p className="uppercase tracking-[0.3em] text-red-500 text-xs font-bold">
            Painel Administrativo
          </p>

          <h1 className="text-5xl font-black mt-2">
            Gerenciamento de Contatos
          </h1>

          <p className="text-zinc-400 mt-3 max-w-2xl">
            Visualize, edite e exclua mensagens enviadas pelos clientes.
          </p>

        </div>

        {/* STATUS */}
        {status && (

          <div className="mb-6 bg-zinc-900 border border-zinc-800 text-zinc-300 p-4 rounded-2xl">
            {status}
          </div>

        )}

        {/* FORM */}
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

              <textarea
                rows={5}
                placeholder="Mensagem"
                value={formData.mensagem}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    mensagem: e.target.value,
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
              Lista de Contatos
            </h2>

          </div>

          {contatos.length === 0 ? (

            <div className="p-10 text-center text-zinc-500">
              Nenhum contato encontrado.
            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-zinc-900">

                  <tr>

                    <th className="text-left p-5 text-sm font-bold text-zinc-400">
                      ID
                    </th>

                    <th className="text-left p-5 text-sm font-bold text-zinc-400">
                      Nome
                    </th>

                    <th className="text-left p-5 text-sm font-bold text-zinc-400">
                      Email
                    </th>

                    <th className="text-left p-5 text-sm font-bold text-zinc-400">
                      Mensagem
                    </th>

                    <th className="text-left p-5 text-sm font-bold text-zinc-400">
                      Ações
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {contatos.map((contato) => (

                    <tr
                      key={contato.id}
                      className="border-t border-zinc-900 hover:bg-zinc-900/50 transition"
                    >

                      <td className="p-5 font-mono text-zinc-400">
                        #{contato.id}
                      </td>

                      <td className="p-5 font-semibold">
                        {contato.nome}
                      </td>

                      <td className="p-5 text-zinc-400">
                        {contato.email}
                      </td>

                      <td className="p-5 text-zinc-400 max-w-sm truncate">
                        {contato.mensagem}
                      </td>

                      <td className="p-5">

                        <div className="flex gap-3">

                          <button
                            onClick={() =>
                              handleEditClick(contato)
                            }
                            className="bg-amber-500 hover:bg-amber-600 transition px-4 py-2 rounded-xl text-sm font-bold"
                          >
                            Editar
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(contato.id)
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