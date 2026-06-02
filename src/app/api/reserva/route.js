import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

// LISTAR RESERVAS
export async function GET() {
  try {
    const [reservas] = await pool.execute(`
      SELECT 
        id,
        nome_completo AS nomeCompleto,
        email,
        telefone,
        numero_pessoas AS numeroPessoas,
        DATE_FORMAT(data_reserva, '%Y-%m-%d') AS dataReserva,
        TIME_FORMAT(horario_reserva, '%H:%i') AS horarioReserva,
        CASE 
          WHEN tipo_mesa = 'padrao' THEN 'padrão'
          WHEN tipo_mesa = 'terrace' THEN 'terraço'
          ELSE tipo_mesa
        END AS tipoMesa,
        observacao_especial AS observacaoEspecial
      FROM reservas
      ORDER BY data_reserva DESC
    `);

    return NextResponse.json(reservas, { status: 200 });

  } catch (error) {
    console.error("Erro ao buscar reservas:", error);

    return NextResponse.json(
      { error: "Erro interno ao buscar reservas." },
      { status: 500 }
    );
  }
}

// CRIAR RESERVA
export async function POST(req) {
  try {
    const body = await req.json();

    const {
      nomeCompleto,
      email,
      telefone,
      numeroPessoas,
      dataReserva,
      horarioReserva,
      tipoMesa,
      observacaoEspecial,
    } = body;

    // VALIDAÇÃO
    if (
      !nomeCompleto ||
      !email ||
      !telefone ||
      !dataReserva ||
      !horarioReserva
    ) {
      return NextResponse.json(
        { error: "Preencha todos os campos obrigatórios." },
        { status: 400 }
      );
    }

    // AJUSTA HORÁRIO
    const horarioFormatado =
      horarioReserva.length === 5
        ? `${horarioReserva}:00`
        : horarioReserva;

    // AJUSTA TIPO DE MESA
    let mesa = tipoMesa;

    if (tipoMesa === "padrão") mesa = "padrao";
    if (tipoMesa === "terraço") mesa = "terrace";

    // INSERT
    const [result] = await pool.execute(
      `
      INSERT INTO reservas (
        nome_completo,
        email,
        telefone,
        numero_pessoas,
        data_reserva,
        horario_reserva,
        tipo_mesa,
        observacao_especial
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        nomeCompleto,
        email,
        telefone,
        Number(numeroPessoas),
        dataReserva,
        horarioFormatado,
        mesa,
        observacaoEspecial?.trim() || null,
      ]
    );

    return NextResponse.json(
      {
        message: "Reserva criada com sucesso!",
        reservaId: result.insertId,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("ERRO REAL:", error);

    return NextResponse.json(
      {
        error: "Erro ao conectar com o banco de dados.",
      },
      { status: 500 }
    );
  }
}

// DELETAR RESERVA
export async function DELETE(req) {
  try {
    const { id } = await req.json();

    await pool.execute(
      "DELETE FROM reservas WHERE id = ?",
      [id]
    );

    return NextResponse.json({
      message: "Reserva deletada com sucesso!",
    });

  } catch (error) {
    console.error("Erro ao deletar reserva:", error);

    return NextResponse.json(
      { error: "Erro interno ao deletar reserva." },
      { status: 500 }
    );
  }
}