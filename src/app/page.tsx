import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="font-sans text-gray-800">

      <section className="flex justify-between items-center px-10 py-16 bg-gray-100">
        <div className="max-w-lg">
          <span className="text-red-500 font-semibold">Restaurante Mexicano</span>
          <h2 className="text-4xl font-bold mt-2 mb-4">
            Sabores autênticos do México
          </h2>
          <p className="mb-6">
            Pratos tradicionais preparados com ingredientes frescos e toque moderno.
          </p>

          <div className="flex gap-4">
            <Link href="/produtos" className="bg-red-500 text-white px-6 py-2 rounded">
              Ver cardápio
            </Link>
            <Link href="/reservas" className="border px-6 py-2 rounded">
              Fazer Reserva
            </Link>
          </div>
        </div>

        <div className="bg-white p-4 rounded shadow max-w-xs">
          <Image
            src="/imagens/tacos al pastor.jpg"
            alt="Tacos"
            width={300}
            height={200}
            className="rounded"
          />
          <span className="text-red-500 font-bold">Especial</span>
          <h3 className="text-xl font-semibold">Tacos al Pastor</h3>
          <p className="text-sm">
            Carne marinada, abacaxi e tortillas artesanais.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10 py-16">
        <div className="p-6 shadow rounded">
          <h3 className="text-xl font-bold mb-2 text-white">Comidas Tradicionais</h3>
          <p className="text-white">Tacos, enchiladas, quesadillas e nachos autênticos.</p>
        </div>

        <div className="p-6 shadow rounded bg-red-100">
          <h3 className="text-xl font-bold mb-2">Bebidas</h3>
          <p>Margaritas, coquetéis e bebidas refrescantes.</p>
        </div>

        <div className="p-6 shadow rounded">
          <h3 className="text-xl font-bold mb-2 text-white">Eventos</h3>
          <p className="text-white">Aniversários, jantares e eventos especiais.</p>
        </div>
      </section>

      <section className="px-10 py-16 bg-gray-50 grid md:grid-cols-2 gap-10">
        <div>
          <span className="text-red-500 font-semibold">Bem-vindo</span>
          <h2 className="text-3xl font-bold mb-4">
            Ambiente acolhedor e moderno
          </h2>
          <p>
            Experiência única com pratos feitos com paixão e atendimento personalizado.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="font-bold">Ingredientes frescos</h4>
            <p>Selecionados diariamente.</p>
          </div>
          <div>
            <h4 className="font-bold">Design moderno</h4>
            <p>Ambiente vibrante e aconchegante.</p>
          </div>
          <div>
            <h4 className="font-bold">Atendimento</h4>
            <p>Equipe preparada para você.</p>
          </div>
        </div>
      </section>
    </main>
  );
}