import { pool } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // 1. Faturamento Total Histórico
    const [totalHistorico] = await pool.execute(
      "SELECT SUM(total) as faturamento FROM pedidos WHERE status != 'Cancelado'"
    );

    // 2. Faturamento dos Últimos 7 dias (Soma Total)
    const [totalSemanaAtual] = await pool.execute(
      "SELECT SUM(total) as faturamento FROM pedidos WHERE status != 'Cancelado' AND criado_em >= DATE_SUB(NOW(), INTERVAL 7 DAY)"
    );

    // 3. Métrica de Carga Operacional
    const [statusPedidos] = await pool.execute(
      "SELECT status, COUNT(id) as qtd FROM pedidos GROUP BY status"
    );

    // 4. Busca o faturamento real do banco agrupado por dia
    const [faturamentoDiario] = await pool.execute(`
      SELECT 
        DATE_FORMAT(criado_em, '%d/%m') as data_dia,
        DAYNAME(criado_em) as dia_semana,
        SUM(total) as faturamento,
        COUNT(id) as pedidos
      FROM pedidos
      WHERE status != 'Cancelado' AND criado_em >= DATE_SUB(NOW(), INTERVAL 7 DAY)
      GROUP BY DATE_FORMAT(criado_em, '%d/%m'), DAYNAME(criado_em)
    `);

    // Dicionário de tradução para os dias da semana
    const diasTraduzidos = {
      'Monday': 'Seg', 'Tuesday': 'Ter', 'Wednesday': 'Qua', 
      'Thursday': 'Qui', 'Friday': 'Sex', 'Saturday': 'Sáb', 'Sunday': 'Dom'
    };

    // --- LÓGICA DE PREENCHIMENTO DE DIAS ZERADOS ---
    // Cria uma lista perfeita contendo exatamente os últimos 7 dias a partir de hoje
    const dadosGrafico = [];
    for (let i = 6; i >= 0; i--) {
      const dataAlvo = new Date();
      dataAlvo.setDate(dataAlvo.getDate() - i);
      
      // Formata a data idêntica ao padrão do banco (Ex: "28/05")
      const diaFormatado = String(dataAlvo.getDate()).padStart(2, '0');
      const mesFormatado = String(dataAlvo.getMonth() + 1).padStart(2, '0');
      const dataChave = `${diaFormatado}/${mesFormatado}`;
      
      const nomeDiaIngles = dataAlvo.toLocaleDateString('en-US', { weekday: 'long' });
      const diaSemanaTexto = diasTraduzidos[nomeDiaIngles] || dataChave;

      // Procura se esse dia gerado tem algum registro vindo do banco
      const registroBanco = faturamentoDiario.find(d => d.data_dia === dataChave);

      dadosGrafico.push({
        dia: diaSemanaTexto,
        data: dataChave,
        valor: registroBanco ? parseFloat(registroBanco.faturamento || 0) : 0,
        pedidos: registroBanco ? registroBanco.pedidos : 0
      });
    }

    // 5. Relatório Consolidado Semanal (Para a Tabela)
    const [relatorioSemanas] = await pool.execute(`
      SELECT 
        YEAR(criado_em) as ano,
        WEEK(criado_em, 1) as semana,
        MIN(DATE_FORMAT(criado_em, '%d/%m')) as inicio_semana,
        COUNT(id) as total_pedidos,
        SUM(total) as faturamento
      FROM pedidos
      WHERE status != 'Cancelado'
      GROUP BY YEAR(criado_em), WEEK(criado_em, 1)
      ORDER BY ano DESC, semana DESC
    `);

    return NextResponse.json({
      totalGeral: totalHistorico[0].faturamento || 0,
      totalSemana: totalSemanaAtual[0].faturamento || 0,
      statusMétricas: statusPedidos,
      dadosGrafico: dadosGrafico, // Retorna os 7 dias exatos e estruturados
      historicoSemanas: relatorioSemanas
    }, { status: 200 });

  } catch (error) {
    console.error("Erro ao gerar dashboard de vendas:", error);
    return NextResponse.json(
      { message: "Erro interno ao gerar dados do painel." },
      { status: 500 }
    );
  }
}