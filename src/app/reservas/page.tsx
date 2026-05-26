'use client';

import { useState } from 'react';

export default function ReservaPage() {
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);

    setTimeout(() => setEnviado(false), 5000);
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <section className="text-center mb-12">
        <span className="text-accent uppercase tracking-widest text-xs font-bold italic">Reserve Agora</span>
        <h2 className="text-4xl font-black mt-2">Faça sua Reserva de Mesa</h2>
        <p className="mt-4 opacity-70">
          Garanta seu lugar no nosso restaurante. Preencha o formulário abaixo e entraremos em contato para confirmar sua reserva.
        </p>
      </section>

      <section className="bg-gray-50 dark:bg-zinc-900 p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800">
        <h3 className="text-2xl font-bold mb-8">Detalhes da Reserva</h3>
        
        {enviado ? (
          <div className="bg-green-600 text-white p-6 rounded-2xl text-center font-bold animate-bounce">
            ✓ Reserva enviada com sucesso! Aguarde nosso contato.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="nome" className="text-sm font-bold opacity-80">Nome Completo:</label>
              <input type="text" id="nome" required className="p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black outline-none focus:border-accent transition-colors" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-bold opacity-80">E-mail:</label>
              <input type="email" id="email" required className="p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black outline-none focus:border-accent transition-colors" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="telefone" className="text-sm font-bold opacity-80">Telefone:</label>
              <input type="tel" id="telefone" required className="p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black outline-none focus:border-accent transition-colors" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="pessoas" className="text-sm font-bold opacity-80">Número de Pessoas:</label>
              <input type="number" id="pessoas" min="1" max="20" required className="p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black outline-none focus:border-accent transition-colors" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="data" className="text-sm font-bold opacity-80">Data da Reserva:</label>
              <input type="date" id="data" required className="p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black outline-none focus:border-accent transition-colors" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="hora" className="text-sm font-bold opacity-80">Hora:</label>
              <input type="time" id="hora" required className="p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black outline-none focus:border-accent transition-colors" />
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="tipo_mesa" className="text-sm font-bold opacity-80">Tipo de Mesa:</label>
              <select id="tipo_mesa" className="p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black outline-none focus:border-accent transition-colors">
                <option value="padrao">Padrão</option>
                <option value="vip">VIP</option>
                <option value="janela">Janela</option>
                <option value="terraço">Terraço</option>
              </select>
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="observacoes" className="text-sm font-bold opacity-80">Observações Especiais:</label>
              <textarea id="observacoes" rows={4} className="p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black outline-none focus:border-accent transition-colors"></textarea>
            </div>

            <button type="submit" className="md:col-span-2 bg-accent text-white py-4 rounded-2xl font-black text-lg hover:bg-red-700 active:scale-95 transition-all shadow-lg shadow-red-500/30">
              Enviar Reserva
            </button>
          </form>
        )}
      </section>
    </main>
  );
}