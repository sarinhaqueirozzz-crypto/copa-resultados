import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// GET /partidas
router.get("/", async (req, res) => {
  try {
    const partidas = await prisma.partida.findMany({
      include: {
        mandante: true,
        visitante: true,
      },
      orderBy: {
        rodada: "asc",
      },
    });

    res.json(partidas);
  } catch (error) {
    res.status(500).json({
      erro: "Erro ao buscar partidas."
    });
  }
});

// GET /partidas/rodada/:numero
router.get("/rodada/:numero", async (req, res) => {

  const rodada = parseInt(req.params.numero);

  if (isNaN(rodada)) {
    return res.status(400).json({
      erro: "Rodada inválida."
    });
  }

  const partidas = await prisma.partida.findMany({

    where: {
      rodada: rodada
    },

    include: {
      mandante: true,
      visitante: true
    },

    orderBy: {
      rodada: "asc"
    }

  });

  res.json(partidas);

});
// GET /partidas/grupo/:grupo/rodada/:numero
router.get("/grupo/:grupo/rodada/:numero", async (req, res) => {

  const grupo = req.params.grupo.toUpperCase();
  const rodada = parseInt(req.params.numero);

  if (isNaN(rodada)) {
    return res.status(400).json({
      erro: "Rodada inválida."
    });
  }

  try {

    const partidas = await prisma.partida.findMany({

      where: {

        rodada: rodada,

        mandante: {
          grupo: grupo
        }

      },

      include: {

        mandante: true,

        visitante: true

      },

      orderBy: {

        id: "asc"

      }

    });

    res.json(partidas);

  } catch (erro) {

    res.status(500).json({

      erro: "Erro ao buscar partidas."

    });

  }

});
// PATCH /partidas/:id/resultado
router.patch("/:id/resultado", async (req, res) => {

  const id = parseInt(req.params.id);

  const { golsMandante, golsVisitante } = req.body;

  try {

    const partida = await prisma.partida.update({

      where: {
        id
      },

      data: {

        golsMandante,

        golsVisitante,

        realizada: true

      }

    });

    res.json(partida);

  } catch (erro) {

    if (erro.code === "P2025") {

      return res.status(404).json({

        erro: "Partida não encontrada."

      });

    }

    res.status(500).json({

      erro: "Erro interno."

    });

  }

});

export default router;