import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '12345678',
  database: 'la_fuego',
  port: 3306,
};

// 1. LISTAR USUÁRIOS (GET)
export async function GET() {
  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT id, nome, email FROM usuarios ORDER BY id ASC');
    await connection.end();
    return NextResponse.json(rows, { status: 200 });
  } catch (error) {
    console.error('Erro no GET:', error);
    if (connection) await connection.end().catch(() => {});
    return NextResponse.json({ error: 'Erro ao buscar usuários', details: error.message }, { status: 500 });
  }
}

// 2. EDITAR USUÁRIO (PUT)
export async function PUT(request) {
  let connection;
  try {
    const { id, nome, email } = await request.json();

    if (!id || !nome || !email) {
      return NextResponse.json({ error: 'Dados insuficientes para atualização.' }, { status: 400 });
    }

    connection = await mysql.createConnection(dbConfig);
    await connection.execute(
      'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
      [nome, email, id]
    );
    await connection.end();

    return NextResponse.json({ message: 'Usuário atualizado com sucesso!' }, { status: 200 });
  } catch (error) {
    console.error('Erro no PUT:', error);
    if (connection) await connection.end().catch(() => {});
    return NextResponse.json({ error: 'Erro ao atualizar usuário', details: error.message }, { status: 500 });
  }
}

// 3. EXCLUIR USUÁRIO (DELETE)
export async function DELETE(request) {
  let connection;
  try {
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json({ error: 'ID do usuário não fornecido.' }, { status: 400 });
    }

    connection = await mysql.createConnection(dbConfig);
    await connection.execute('DELETE FROM usuarios WHERE id = ?', [id]);
    await connection.end();

    return NextResponse.json({ message: 'Usuário excluído com sucesso!' }, { status: 200 });
  } catch (error) {
    console.error('Erro no DELETE:', error);
    if (connection) await connection.end().catch(() => {});
    return NextResponse.json({ error: 'Erro ao excluir usuário', details: error.message }, { status: 500 });
  }
}