"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Header() {
  const [user, setUser] = useState<{ nome: string } | null>(null);
  const router = useRouter();

  const carregarUsuario = () => {
    const logged = localStorage.getItem("usuarioLogado");
    setUser(logged ? JSON.parse(logged) : null);
  };

  useEffect(() => {
    carregarUsuario();
    window.addEventListener("authChange", carregarUsuario);
    return () => window.removeEventListener("authChange", carregarUsuario);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("usuarioLogado");
    setUser(null);
    router.push("/login");
  };

  return (
    <header className="flex justify-between items-center px-6 md:px-16 py-4 bg-black border-b border-zinc-800 sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-3">
        <Image src="/imagens/la fuego logo.png" alt="La Fuego" width={40} height={40} />
        <div>
          <h1 className="text-xl font-bold text-white">La Fuego</h1>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">Sabores do México</p>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-6">
        <Link href="/" className="text-white hover:text-red-600 transition text-sm font-medium">Home</Link>
        <Link href="/produtos" className="text-white hover:text-red-600 transition text-sm font-medium">Menu</Link>
        <Link href="/destaque" className="text-white hover:text-red-600 transition text-sm font-medium">Destaques</Link>
        <Link href="/reservas" className="text-white hover:text-red-600 transition text-sm font-medium">Reservas</Link>
        <Link href="/contato" className="text-white hover:text-red-600 transition text-sm font-medium">Contato</Link>
        <Link href="/sobre" className="text-white hover:text-red-600 transition text-sm font-medium">Sobre</Link>
        <Link href="/carrinho" className="text-white hover:text-red-600 transition text-sm font-medium">Carrinho</Link>
        <Link href="/admin" className="text-white hover:text-red-600 transition text-sm font-medium">ADMIN</Link>
        {user ? (
          <div className="flex items-center gap-4 ml-2 pl-4 border-l border-zinc-700">
            
            <Link href="/perfil" className="group flex flex-col items-start">
              <span className="text-accent text-[10px] uppercase font-black tracking-tighter opacity-70 group-hover:opacity-100">Meu Perfil</span>
              <span className="text-white text-xs font-bold group-hover:text-accent transition-colors">
                Olá, {user.nome}
              </span>
            </Link>
            
            <button 
              onClick={handleLogout} 
              className="bg-zinc-900 border border-zinc-800 text-white/50 hover:text-red-500 hover:border-red-500/30 px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all"
            >
              Sair
            </button>
          </div>
        ) : (
          <Link href="/login" className="bg-accent text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-red-700 transition">
            Login
          </Link>
        )}
      </nav>
    </header>
  );
}