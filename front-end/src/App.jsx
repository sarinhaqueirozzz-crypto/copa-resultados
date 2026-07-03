
import { useEffect, useState } from "react";
import api from "./services/api";

import Header from "./components/Header";
import SelecaoCard from "./components/SelecaoCard";
import TabelaClassificacao from "./components/TabelaClassificacao";
import PartidaCard from "./components/PartidaCard";

function App() {
  const [selecoes, setSelecoes] = useState([]);
  const [classificacao, setClassificacao] = useState([]);
  const [grupoSelecionado, setGrupoSelecionado] = useState("A");
  const [partidas, setPartidas] = useState([]);
  const [rodadaSelecionada, setRodadaSelecionada] = useState(1);

  useEffect(() => {
    async function carregarDados() {
      try {
        const respostaPartidas = await api.get(
          `/partidas/grupo/${grupoSelecionado}/rodada/${rodadaSelecionada}`
        );

        setPartidas(respostaPartidas.data);

        const respostaSelecoes = await api.get(
          `/selecoes/grupo/${grupoSelecionado}`
        );

        setSelecoes(respostaSelecoes.data);

        const respostaClassificacao = await api.get(
          `/selecoes/classificacao/${grupoSelecionado}`
        );

        setClassificacao(respostaClassificacao.data.tabela);
      } catch (erro) {
        console.error(erro);
      }
    }

    carregarDados();
  }, [grupoSelecionado, rodadaSelecionada]);

  return (
    <div className="container">
      <Header />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",          gap: "22px",
          marginBottom: "35px",
        }}
      >
        <div className="card" style={{ padding: "30px" }}>
          <p style={{ color: "#6B7280", marginBottom: 10 }}>
            Grupo Atual
          </p>

          <h2
            style={{
              fontSize: "34px",
              color: "#2563EB",
              margin: 0,
            }}
          >
            {grupoSelecionado}
          </h2>
        </div>

        <div className="card" style={{ padding: "20px" }}>
          <p style={{ color: "#6B7280", marginBottom: 10 }}>
            Seleções
          </p>

          <h2
            style={{
              fontSize: "34px",
              margin: 0,
            }}
          >
            {selecoes.length}
          </h2>
        </div>

        <div className="card" style={{ padding: "30px" }}>
          <p style={{ color: "#6B7280", marginBottom: 10 }}>
            Jogos da Rodada
          </p>

          <h2
            style={{
              fontSize: "34px",
              margin: 0,
            }}
          >
            {partidas.length}
          </h2>
        </div>

        <div className="card" style={{ padding: "20px" }}>
          <p style={{ color: "#6B7280", marginBottom: 10 }}>
            Rodada
          </p>

          <h2
            style={{
              fontSize: "34px",
              margin: 0,
            }}
          >
            {rodadaSelecionada}
          </h2>
        </div>

        <div className="card" style={{ padding: "20px" }}>
          <p style={{ color: "#6B7280", marginBottom: 10 }}>
            Classificados
          </p>

          <h2
            style={{
              fontSize: "34px",
              margin: 0,
            }}
          >
            2
          </h2>
        </div>

        <div className="card" style={{ padding: "20px" }}>
          <p
  style={{
    color: "#6B7280",
    marginBottom: 6,
    fontSize: "14px",
  }}
>
            Total de Pontos
          </p>

          <h2
            style={{
              fontSize: "34px",
              margin: 0,
            }}
          >
            {classificacao.reduce(
              (total, time) => total + time.pontos,
              0
            )}
          </h2>
        </div>
      </div>

      <div
        className="card"
        style={{
          padding: "25px",
          marginBottom: "40px",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
            }}
          >
            Grupo
          </label>

          <select
            value={grupoSelecionado}
            onChange={(e) => setGrupoSelecionado(e.target.value)}
          >
            <option>A</option>
            <option>B</option>
            <option>C</option>
            <option>D</option>
            <option>E</option>
            <option>F</option>
            <option>G</option>
            <option>H</option>
          </select>
        </div>

        <div>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
            }}
          >
            Rodada
          </label>

          <select
            value={rodadaSelecionada}
            onChange={(e) =>
              setRodadaSelecionada(Number(e.target.value))
            }
          >
            <option value={1}>1ª Rodada</option>
            <option value={2}>2ª Rodada</option>
            <option value={3}>3ª Rodada</option>
          </select>
        </div>
      </div>

      <div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "25px",
    alignItems: "start",
    marginTop: "10px",
  }}
>
  <div className="card" style={{ padding: "20px" }}>
    <h2 style={{ marginBottom: "15px" }}>Seleções</h2>

    {selecoes.map((selecao) => (
      <SelecaoCard key={selecao.id} selecao={selecao} />
    ))}
  </div>

  <div className="card" style={{ padding: "20px" }}>
    <h2 style={{ marginBottom: "15px" }}>Classificação</h2>

    <TabelaClassificacao tabela={classificacao} />
  </div>
</div>

      <div className="card" style={{ padding: "25px", marginTop: "30px" }}>
  <h2 style={{ marginBottom: "20px" }}>Partidas</h2>

  {partidas.length === 0 ? (
    <div style={{ textAlign: "center", padding: "30px", color: "#6B7280" }}>
      Nenhuma partida encontrada.
    </div>
  ) : (
    partidas.map((partida) => (
      <PartidaCard key={partida.id} partida={partida} />
    ))
  )}
</div>
    </div>
  );
}

export default App;