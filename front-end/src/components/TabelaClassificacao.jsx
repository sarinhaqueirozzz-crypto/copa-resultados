function TabelaClassificacao({ tabela }) {
  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          background: "#fff",
          borderCollapse: "separate",
          borderSpacing: 0,
          borderRadius: "12px",
          overflow: "hidden",
          minWidth: "700px"
        }}
      >
        <thead>
          <tr style={{ background: "#1D4ED8", color: "white" }}>
            <th style={{ padding: "14px", textAlign: "left" }}>Seleção</th>
            <th style={{ padding: "14px" }}>P</th>
            <th style={{ padding: "14px" }}>J</th>
            <th style={{ padding: "14px" }}>V</th>
            <th style={{ padding: "14px" }}>E</th>
            <th style={{ padding: "14px" }}>D</th>
            <th style={{ padding: "14px" }}>GP</th>
            <th style={{ padding: "14px" }}>GC</th>
            <th style={{ padding: "14px" }}>SG</th>
          </tr>
        </thead>

        <tbody>
          {tabela.map((time, index) => (
            <tr
              key={time.sigla}
              style={{
                textAlign: "center",
                borderBottom: "1px solid #EEF2F7",
                background: index < 2 ? "#ECFDF5" : "#fff"
              }}
            >
              <td
                style={{
                  padding: "14px",
                  textAlign: "left"
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px"
                  }}
                >
                  <img
                    src={time.bandeira}
                    width="28"
                    height="20"
                    style={{ borderRadius: "3px" }}
                    alt={time.selecao}
                  />
                  <span style={{ fontWeight: "600" }}>
                    {time.selecao}
                  </span>
                </div>
              </td>

              <td style={{ padding: "14px" }}>{time.pontos}</td>
              <td style={{ padding: "14px" }}>{time.jogos}</td>
              <td style={{ padding: "14px" }}>{time.vitorias}</td>
              <td style={{ padding: "14px" }}>{time.empates}</td>
              <td style={{ padding: "14px" }}>{time.derrotas}</td>
              <td style={{ padding: "14px" }}>{time.golsPro}</td>
              <td style={{ padding: "14px" }}>{time.golsContra}</td>
              <td style={{ padding: "14px", fontWeight: "700" }}>
                {time.saldoGols}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TabelaClassificacao;