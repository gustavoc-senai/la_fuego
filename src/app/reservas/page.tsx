'use client';

import { useState } from 'react';

export default function ReservaPage() {

  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const [nomeCompleto, setNomeCompleto] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [numeroPessoas, setNumeroPessoas] = useState(2);
  const [dataReserva, setDataReserva] = useState('');
  const [horarioReserva, setHorarioReserva] = useState('');
  const [tipoMesa, setTipoMesa] = useState('padrão');
  const [observacaoEspecial, setObservacaoEspecial] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    setErro('');

    const [hora, minuto] = horarioReserva.split(':').map(Number);

    if (
      hora < 11 ||
      hora > 23 ||
      (hora === 23 && minuto > 0)
    ) {
      setErro('Horário permitido apenas entre 11:00 e 23:00.');
      return;
    }

    setCarregando(true);

    try {

      const response = await fetch('/api/reserva', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nomeCompleto,
          email,
          telefone,
          numeroPessoas,
          dataReserva,
          horarioReserva,
          tipoMesa,
          observacaoEspecial,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErro(data.error || 'Erro ao enviar reserva.');
        return;
      }

      setEnviado(true);

      // LIMPA CAMPOS
      setNomeCompleto('');
      setEmail('');
      setTelefone('');
      setNumeroPessoas(2);
      setDataReserva('');
      setHorarioReserva('');
      setTipoMesa('padrão');
      setObservacaoEspecial('');

      setTimeout(() => {
        setEnviado(false);
      }, 5000);

    } catch (error) {

      console.log(error);

      setErro('Erro de conexão com o servidor.');

    } finally {

      setCarregando(false);

    }
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">

      <section className="text-center mb-12">
        <span className="text-accent uppercase tracking-widest text-xs font-bold italic">
          Reserve Agora
        </span>

        <h2 className="text-4xl font-black mt-2">
          Faça sua Reserva de Mesa
        </h2>

        <p className="mt-4 opacity-70">
          Garanta seu lugar no nosso restaurante.
        </p>
      </section>

      <section className="bg-gray-50 dark:bg-zinc-900 p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800">

        {erro && (
          <div className="mb-6 bg-red-600 text-white p-4 rounded-2xl text-center font-bold text-sm">
            {erro}
          </div>
        )}

        {enviado ? (
          <div className="bg-green-600 text-white p-6 rounded-2xl text-center font-bold">
            Reserva enviada com sucesso!
          </div>
        ) : (

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >

            <input
              type="text"
              placeholder="Nome Completo"
              required
              value={nomeCompleto}
              onChange={(e) => setNomeCompleto(e.target.value)}
              className="p-3 rounded-xl border"
            />

            <input
              type="email"
              placeholder="E-mail"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 rounded-xl border"
            />

            <input
              type="tel"
              placeholder="Telefone"
              required
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              className="p-3 rounded-xl border"
            />

            <input
              type="number"
              min="1"
              max="20"
              required
              value={numeroPessoas}
              onChange={(e) =>
                setNumeroPessoas(Number(e.target.value))
              }
              className="p-3 rounded-xl border"
            />

            <input
              type="date"
              required
              value={dataReserva}
              onChange={(e) => setDataReserva(e.target.value)}
              className="p-3 rounded-xl border"
            />

            <input
              type="time"
              required
              value={horarioReserva}
              onChange={(e) => setHorarioReserva(e.target.value)}
              className="p-3 rounded-xl border"
            />

            <select
              value={tipoMesa}
              onChange={(e) => setTipoMesa(e.target.value)}
              className="p-3 rounded-xl border md:col-span-2"
            >
              <option value="padrão">Padrão</option>
              <option value="vip">VIP</option>
              <option value="janela">Janela</option>
              <option value="terraço">Terraço</option>
            </select>

            <textarea
              rows={4}
              placeholder="Observações especiais"
              value={observacaoEspecial}
              onChange={(e) =>
                setObservacaoEspecial(e.target.value)
              }
              className="p-3 rounded-xl border md:col-span-2"
            />

            <button
              type="submit"
              disabled={carregando}
              className="md:col-span-2 bg-red-600 text-white py-4 rounded-2xl font-black"
            >
              {carregando ? 'Processando...' : 'Enviar Reserva'}
            </button>

          </form>
        )}
      </section>
    </main>
  );
}