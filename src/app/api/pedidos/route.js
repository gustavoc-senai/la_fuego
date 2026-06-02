import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

// 1. LISTAR TODOS OS PEDIDOS (Mantém o GET igual)
export async function GET() {
  try {
    const [pedidos] = await pool.execute("SELECT * FROM pedidos ORDER BY criado_em ASC");
    for (let pedido of pedidos) {
      const [itens] = await pool.execute(
        "SELECT produto_nome, quantidade, preco_unitario FROM pedido_itens WHERE pedido_id = ?",
        [pedido.id]
      );
      pedido.itens = itens;
    }
    return NextResponse.json(pedidos, { status: 200 });
  } catch (error) {
    console.error("Erro ao buscar pedidos:", error);
    return NextResponse.json({ message: "Erro interno ao buscar pedidos." }, { status: 500 });
  }
}

// 2. ATUALIZAR STATUS DO PEDIDO (Mantém o PUT igual)
export async function PUT(req) {
  try {
    const { id, status } = await req.json();
    await pool.execute("UPDATE pedidos SET status = ? WHERE id = ?", [status, id]);
    return NextResponse.json({ message: "Status do pedido atualizado!" });
  } catch (error) {
    console.error("Erro ao atualizar status:", error);
    return NextResponse.json({ message: "Erro interno ao atualizar status." }, { status: 500 });
  }
}

// ========================================================
// 3. ADICIONE ESTE MÉTODO POST PARA CRIAR PEDIDOS DO CARRINHO
// ========================================================
export async function POST(req) {
  try {
    const { cliente_nome, cliente_email, total, itens } = await req.json();

    if (!cliente_nome || !cliente_email || !total || !itens || itens.length === 0) {
      return NextResponse.json(
        { message: "Dados incompletos para finalizar o pedido." },
        { status: 400 }
      );
    }

    // Opcional: Tenta descobrir o id do usuário caso ele exista no banco
    const [user] = await pool.execute("SELECT id FROM usuarios WHERE email = ?", [cliente_email]);
    const usuario_id = user.length > 0 ? user[0].id : null;

    // 1. Insere na tabela principal de pedidos
    const [resultPedido] = await pool.execute(
      "INSERT INTO pedidos (usuario_id, cliente_nome, cliente_email, total, status) VALUES (?, ?, ?, ?, 'Pendente')",
      [usuario_id, cliente_nome, cliente_email, total]
    );

    const novoPedidoId = resultPedido.insertId;

    // 2. Insere os itens vinculando-os ao ID do pedido criado acima
    for (let item of itens) {
      // Garantindo valores padrão se o seu carrinho tiver quantidades fixas ou mutáveis (Ex: item.quantidade || 1)
      const qtd = item.quantidade || 1; 
      await pool.execute(
        "INSERT INTO pedido_itens (pedido_id, produto_nome, quantidade, preco_unitario) VALUES (?, ?, ?, ?)",
        [novoPedidoId, item.nome, qtd, item.preco]
      );
    }

    return NextResponse.json(
      { message: "Pedido gravado com sucesso no banco!", pedidoId: novoPedidoId },
      { status: 201 }
    );

  } catch (error) {
    console.error("Erro ao criar pedido no banco:", error);
    return NextResponse.json(
      { message: "Erro interno ao processar o pedido." },
      { status: 500 }
    );
  }
}