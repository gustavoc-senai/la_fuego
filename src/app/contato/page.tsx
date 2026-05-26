'use client';

import { useState, FormEvent } from 'react';

export default function Home() {

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: '',
  });

  const [status, setStatus] = useState('');
  const [mensagemEnviada, setMensagemEnviada] = useState(false);

  const user = { nome: 'Visitante' };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setStatus('Enviando...');

    try {

      const response = await fetch('/api/contato', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {

        setMensagemEnviada(true);

        setStatus('Contato cadastrado com sucesso!');

        setFormData({
          nome: '',
          email: '',
          mensagem: '',
        });

      } else {

        setStatus(`Erro: ${data.error}`);

      }

    } catch (error) {

      console.log(error);

      setStatus('Erro de conexão com o servidor.');

    }
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">

      <section className="text-center mb-16">

        <span className="text-accent uppercase tracking-widest text-xs font-bold italic">
          Fale Conosco
        </span>

        <h2 className="text-4xl font-black mt-2">
          Central de Atendimento
        </h2>

        <p className="mt-4 opacity-70 max-w-2xl mx-auto">
          Dúvidas sobre sua reserva ou quer apenas bater um papo?
          Nossa equipe está pronta para ajudar.
        </p>

      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* ESQUERDA */}
        <div className="space-y-8">

          <div className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800 shadow-sm">

            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="text-accent">●</span>
              Status da sua Reserva
            </h3>

            <div className="space-y-4">

              <div className="p-4 bg-white dark:bg-black rounded-2xl border-l-4 border-yellow-500 shadow-sm">

                <p className="text-sm font-bold">
                  Reserva #8842
                </p>

                <p className="text-xs opacity-60">
                  Status:
                  <span className="text-yellow-500 font-bold">
                    {' '}Em análise
                  </span>
                </p>

                <p className="text-xs mt-2 italic">
                  "Olá {user.nome}, recebemos seu pedido de mesa."
                </p>

              </div>

            </div>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-accent text-white p-6 rounded-3xl text-center">

              <strong className="block text-xl">
                WhatsApp
              </strong>

              <p className="text-sm opacity-90 mt-1">
                (11) 99999-9999
              </p>

            </div>

            <div className="bg-zinc-900 text-white p-6 rounded-3xl text-center">

              <strong className="block text-xl">
                E-mail
              </strong>

              <p className="text-sm opacity-90 mt-1">
                hola@lafuego.com
              </p>

            </div>

          </div>

        </div>

        {/* DIREITA */}
        <div className="bg-gray-50 dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-zinc-800 shadow-xl">

          <h3 className="text-2xl font-bold mb-6">
            Envie uma mensagem
          </h3>

          {mensagemEnviada ? (

            <div className="bg-green-600 text-white p-8 rounded-2xl text-center">

              <p className="text-3xl mb-2">
                ✉️
              </p>

              <p className="font-bold">
                Mensagem enviada com sucesso!
              </p>

              <p className="text-sm opacity-80 mt-1">
                Responderemos em até 24 horas.
              </p>

            </div>

          ) : (

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                name="nome"
                placeholder="Seu nome"
                required
                value={formData.nome}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    nome: e.target.value,
                  })
                }
                className="w-full p-4 rounded-2xl border dark:bg-black outline-none focus:border-accent transition-all text-sm"
              />

              <input
                type="email"
                name="email"
                placeholder="Seu email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                className="w-full p-4 rounded-2xl border dark:bg-black outline-none focus:border-accent transition-all text-sm"
              />

              <textarea
                rows={5}
                name="mensagem"
                placeholder="Como podemos ajudar?"
                required
                value={formData.mensagem}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    mensagem: e.target.value,
                  })
                }
                className="w-full p-4 rounded-2xl border dark:bg-black outline-none focus:border-accent transition-all text-sm"
              />

              <button
                type="submit"
                className="w-full bg-accent text-white py-4 rounded-2xl font-black hover:bg-red-700 transition-all active:scale-95 shadow-lg shadow-red-500/20"
              >
                Enviar Mensagem
              </button>

            </form>

          )}

          {status && (
            <p className="mt-4 text-sm text-center">
              {status}
            </p>
          )}

        </div>

      </div>

    </main>
  );
}