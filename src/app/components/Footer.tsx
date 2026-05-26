import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 md:px-16 py-12 border-t border-gray-800">
      <div className="grid md:grid-cols-4 gap-8 mb-8 max-w-7xl mx-auto">
        <div>
          <h3 className="text-white font-bold mb-4 italic text-xl">La Fuego</h3>
          <p className="text-sm">Restaurante de alta gastronomia mexicana com ambiente sofisticado e sabores autênticos.</p>
          <p className="text-xs mt-4 opacity-50">Rua do Sabor, 123 - São Paulo, SP</p>
        </div>

        <div>
          <h3 className="text-white font-bold mb-4">Menu</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/produtos" className="hover:text-accent transition">Cardápio</Link></li>
            <li><Link href="/destaque" className="hover:text-accent transition">Destaques</Link></li>
            <li><Link href="/reservas" className="hover:text-accent transition">Reservas</Link></li>
            <li><Link href="/sobre" className="hover:text-accent transition">Sobre nós</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-4">Suporte</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/contato" className="hover:text-accent transition">Falar com Restaurante</Link></li>
            <li><Link href="/contato" className="hover:text-accent transition">Status da Reserva</Link></li>
            <li><Link href="/perfil" className="hover:text-accent transition">Minha Conta</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-4">Contato</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"> (11) 3456-7890</li>
            <li className="flex items-center gap-2"> contato@lafuego.com.br</li>
            <li className="mt-4 text-xs text-accent font-bold uppercase tracking-widest">
              Aberto Seg-Dom: 11h - 23h
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 pt-8 text-center text-[10px] uppercase tracking-[0.2em] max-w-7xl mx-auto opacity-40">
        <p>© 2026 La Fuego Mexicano. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}