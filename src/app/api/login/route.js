import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'la_fuego',
};

export async function POST(request) {
  try {
    const { login, senha, role } = await request.json();

    const connection = await mysql.createConnection(dbConfig);

    // 1. SE CLICOU EM ADMINISTRADOR
    if (role === 'RESTRITO_ADMIN') {
      // AJUSTADO: Busca na tabela 'administradores' usando apenas a coluna 'usuario' e 'senha'
      const [rows] = await connection.execute(
        'SELECT * FROM administradores WHERE usuario = ? AND senha = ?',
        [login, senha]
      );

      await connection.end();

      if (rows.length === 0) {
        return NextResponse.json(
          { message: 'Usuário ou senha de Administrador incorretos.' },
          { status: 401 }
        );
      }

      const adminLogado = rows[0];

      return NextResponse.json({
        message: 'Admin autenticado com sucesso',
        token: 'token-admin-valido',
        user: {
          nome: adminLogado.usuario, // Passa o valor da coluna 'usuario' como o nome para o front
          role: 'RESTRITO_ADMIN'
        }
      });
    } 
    
    // 2. SE CLICOU EM CLIENTE
    else {
      // MANTIDO: Busca na tabela 'usuarios' usando as colunas 'email', 'nome' e 'senha'
      const [rows] = await connection.execute(
        'SELECT * FROM usuarios WHERE (email = ? OR nome = ?) AND senha = ?',
        [login, login, senha]
      );

      await connection.end();

      if (rows.length === 0) {
        return NextResponse.json(
          { message: 'Usuário ou senha de Cliente incorretos.' },
          { status: 401 }
        );
      }

      const usuarioLogado = rows[0];

      return NextResponse.json({
        message: 'Cliente autenticado com sucesso',
        user: {
          nome: usuarioLogado.nome
        }
      });
    }

  } catch (error) {
    console.error('Erro no servidor de login:', error);
    return NextResponse.json(
      { message: 'Erro interno no servidor ao tentar logar.', error: error.message },
      { status: 500 }
    );
  }
}