import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// GET /selecoes
router.get("/", async (req, res) => {
  try {
    const selecoes = await prisma.selecao.findMany({
      orderBy: [
        { grupo: "asc" },
        { nome: "asc" }
      ]
    });

    res.json(selecoes);
  } catch (error) {
    res.status(500).json({
      erro: "Erro ao buscar seleções."
    });
  }
});

// GET /selecoes/grupo/:letra
router.get("/grupo/:letra", async (req, res) => {
  try {
    const grupo = req.params.letra.toUpperCase();

    const selecoes = await prisma.selecao.findMany({
      where: {
        grupo: grupo
      },
      orderBy: {
        nome: "asc"
      }
    });

    if (selecoes.length === 0) {
      return res.status(404).json({
        erro: "Grupo não encontrado."
      });
    }

    res.json(selecoes);

  } catch (error) {
    res.status(500).json({
      erro: "Erro ao buscar grupo."
    });
  }
});

// GET /selecoes/classificacao/:grupo
router.get("/classificacao/:grupo", async (req, res) => {
  try {

    const grupo = req.params.grupo.toUpperCase();

    const selecoes = await prisma.selecao.findMany({
      where: {
        grupo: grupo
      }
    });

    if (selecoes.length === 0) {
      return res.status(404).json({
        erro: "Grupo não encontrado."
      });
    }

    const ids = selecoes.map((s) => s.id);

    const partidas = await prisma.partida.findMany({
      where: {
        realizada: true,
        OR: [
          {
            mandanteId: {
              in: ids
            }
          },
          {
            visitanteId: {
              in: ids
            }
          }
        ]
      }
    });

    const tabela = selecoes.map((s) => ({
      selecao: s.nome,
      sigla: s.sigla,
      bandeira: s.bandeira,
      jogos: 0,
      pontos: 0,
      vitorias: 0,
      empates: 0,
      derrotas: 0,
      golsPro: 0,
      golsContra: 0,
      saldoGols: 0
    }));

    for (const partida of partidas) {

      const mandanteSelecao = selecoes.find(
        (s) => s.id === partida.mandanteId
      );

      const visitanteSelecao = selecoes.find(
        (s) => s.id === partida.visitanteId
      );

      const mandante = tabela.find(
        (t) => t.sigla === mandanteSelecao.sigla
      );

      const visitante = tabela.find(
        (t) => t.sigla === visitanteSelecao.sigla
      );

      mandante.jogos++;
      visitante.jogos++;

      mandante.golsPro += partida.golsMandante;
      mandante.golsContra += partida.golsVisitante;

      visitante.golsPro += partida.golsVisitante;
      visitante.golsContra += partida.golsMandante;

      if (partida.golsMandante > partida.golsVisitante) {

        mandante.vitorias++;
        mandante.pontos += 3;

        visitante.derrotas++;

      } else if (partida.golsMandante < partida.golsVisitante) {

        visitante.vitorias++;
        visitante.pontos += 3;

        mandante.derrotas++;

      } else {

        mandante.empates++;
        visitante.empates++;

        mandante.pontos++;
        visitante.pontos++;

      }

    }

    tabela.forEach((time) => {
      time.saldoGols = time.golsPro - time.golsContra;
    });

    tabela.sort((a, b) => {

      if (b.pontos !== a.pontos) {
        return b.pontos - a.pontos;
      }

      if (b.saldoGols !== a.saldoGols) {
        return b.saldoGols - a.saldoGols;
      }

      return b.golsPro - a.golsPro;

    });

    res.json({
      grupo,
      tabela
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      erro: "Erro ao calcular classificação."
    });

  }
});

export default router;