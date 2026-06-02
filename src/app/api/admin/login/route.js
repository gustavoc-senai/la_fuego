import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { usuario, senha } = await request.json();

    if (!usuario || !senha) {
      return NextResponse.json(
        { message: "Usuário e senha são obrigatórios." },
        { status: 400 }
      );
    }

    // Consulta o administrador no banco
    const [rows] = await pool.execute(
      "SELECT id, usuario FROM administradores WHERE usuario = ? AND senha = ?",
      [usuario, senha]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { message: "Usuário ou senha administrativa incorretos." },
        { status: 401 }
      );
    }

    const adminLogado = rows[0];

    return NextResponse.json({
      success: true,
      message: "Autenticação administrativa bem-sucedida.",
      admin: {
        id: adminLogado.id,
        usuario: adminLogado.usuario,
        role: "RESTRITO_ADMIN" // Tag de segurança para o Front-end
      }
    }, { status: 200 });

  } catch (error) {
    console.error("Erro no login do administrador:", error);
    return NextResponse.json(
      { message: "Erro interno no servidor de autenticação." },
      { status: 500 }
    );
  }
}