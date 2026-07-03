function PartidaCard({ partida }) {
  return (
    <div
      className="card"
      style={{
        padding: "22px",
        marginBottom: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        transition: ".25s",
      }}
    >
      {/* Time Mandante */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          width: "35%",
        }}
      >
        <img
          src={partida.mandante.bandeira}
          alt={partida.mandante.nome}
          width="48"
        />

        <strong>{partida.mandante.nome}</strong>
      </div>

      {/* Placar */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <div
          style={{
            fontSize: "34px",
            fontWeight: "700",
            color: "#2563EB",
          }}
        >
          {partida.golsMandante} × {partida.golsVisitante}
        </div>

        <span
          style={{
            background: partida.realizada
              ? "#DCFCE7"
              : "#FEF3C7",

            color: partida.realizada
              ? "#15803D"
              : "#D97706",

            padding: "6px 16px",
            borderRadius: "20px",
            fontSize: "14px",
            fontWeight: "600",
          }}
        >
          {partida.realizada ? "Finalizada" : "Em breve"}
        </span>
      </div>

      {/* Time Visitante */}

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: "12px",
          width: "35%",
        }}
      >
        <strong>{partida.visitante.nome}</strong>

        <img
          src={partida.visitante.bandeira}
          alt={partida.visitante.nome}
          width="48"
        />
      </div>
    </div>
  );
}

export default PartidaCard;