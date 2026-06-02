import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

// 1. LISTAR USUÁRIOS (Usado pelo Painel Adm)
export async function GET() {
  try {
    // Busca id, nome e email (senha oculta por segurança)
    const [rows] = await pool.execute("SELECT id, nome, email FROM usuarios");
    return NextResponse.json(rows, { status: 200 });
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    return NextResponse.json(
      { message: "Erro interno ao buscar usuários." },
      { status: 500 }
    );
  }
}

// 2. CADASTRAR USUÁRIO (Usado pela página de Cadastro)
export async function POST(req) {
  try {
    const { nome, email, senha } = await req.json();

    if (!nome || !email || !senha) {
      return NextResponse.json(
        { message: "Campos obrigatórios estão em falta." },
        { status: 400 }
      );
    }

    const [user] = await pool.execute(
      "SELECT * FROM usuarios WHERE email = ? OR nome = ?",
      [email, nome]
    );

    if (user.length > 0) {
      return NextResponse.json(
        { message: "Este utilizador ou e-mail já está registado." },
        { status: 409 }
      );
    }

    await pool.execute(
      "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
      [nome, email, senha]
    );

    return NextResponse.json(
      { message: "Utilizador criado com sucesso!" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erro na API de cadastro:", error);
    return NextResponse.json(
      { message: "Erro interno no servidor." },
      { status: 500 }
    );
  }
}

// 3. ATUALIZAR USUÁRIO (Usado pelo Painel Adm)
export async function PUT(req) {
  try {
    const { id, nome, email, senha } = await req.json();

    if (!id || !nome || !email) {
      return NextResponse.json(
        { message: "ID, nome e email são obrigatórios." },
        { status: 400 }
      );
    }

    // Se o administrador digitou uma nova senha, atualiza ela também
    if (senha && senha.trim() !== "") {
      await pool.execute(
        "UPDATE usuarios SET nome = ?, email = ?, senha = ? WHERE id = ?",
        [nome, email, senha, id]
      );
    } else {
      // Se não enviou senha, atualiza apenas nome e e-mail
      await pool.execute(
        "UPDATE usuarios SET nome = ?, email = ? WHERE id = ?",
        [nome, email, id]
      );
    }

    return NextResponse.json({ message: "Usuário atualizado com sucesso!" });
  } catch (error) {
    console.error("Erro ao atualizar usuário:", error);
    return NextResponse.json(
      { message: "Erro interno ao atualizar usuário." },
      { status: 500 }
    );
  }
}

// 4. EXCLUIR USUÁRIO (Usado pelo Painel Adm)
export async function DELETE(req) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json(
        { message: "ID do usuário é obrigatório." },
        { status: 400 }
      );
    }

    await pool.execute("DELETE FROM usuarios WHERE id = ?", [id]);

    return NextResponse.json({ message: "Usuário excluído com sucesso!" });
  } catch (error) {
    console.error("Erro ao excluir usuário:", error);
    return NextResponse.json(
      { message: "Erro interno ao excluir usuário." },
      { status: 500 }
    );
  }
}