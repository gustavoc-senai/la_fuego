import pool from '@/lib/db';
import { NextResponse } from 'next/server';

// GET
export async function GET() {

  try {

    const [rows] = await pool.execute(
      'SELECT * FROM contatos ORDER BY id ASC'
    );

    return NextResponse.json(rows);

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      { error: 'Erro ao buscar contatos' },
      { status: 500 }
    );
  }
}

// POST
export async function POST(request) {

  try {

    const {
      nome,
      email,
      mensagem,
    } = await request.json();

    if (!nome || !email || !mensagem) {

      return NextResponse.json(
        { error: 'Nome, email e mensagem são obrigatórios' },
        { status: 400 }
      );
    }

    const query = `
      INSERT INTO contatos
      (nome, email, mensagem)
      VALUES (?, ?, ?)
    `;

    const [result] = await pool.execute(query, [
      nome,
      email,
      mensagem,
    ]);

    return NextResponse.json(
      {
        success: true,
        message: 'Contato criado com sucesso!',
        id: result.insertId,
      },
      { status: 201 }
    );

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      { error: 'Erro ao criar contato' },
      { status: 500 }
    );
  }
}

// PUT
export async function PUT(request) {

  try {

    const {
      id,
      nome,
      email,
      mensagem,
    } = await request.json();

    if (!id) {

      return NextResponse.json(
        { error: 'ID obrigatório' },
        { status: 400 }
      );
    }

    const query = `
      UPDATE contatos
      SET nome = ?, email = ?, mensagem = ?
      WHERE id = ?
    `;

    await pool.execute(query, [
      nome,
      email,
      mensagem,
      id,
    ]);

    return NextResponse.json({
      success: true,
      message: 'Contato atualizado com sucesso!',
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      { error: 'Erro ao atualizar contato' },
      { status: 500 }
    );
  }
}

// DELETE
export async function DELETE(request) {

  try {

    const { id } = await request.json();

    if (!id) {

      return NextResponse.json(
        { error: 'ID obrigatório' },
        { status: 400 }
      );
    }

    await pool.execute(
      'DELETE FROM contatos WHERE id = ?',
      [id]
    );

    return NextResponse.json({
      success: true,
      message: 'Contato excluído com sucesso!',
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      { error: 'Erro ao excluir contato' },
      { status: 500 }
    );
  }
}