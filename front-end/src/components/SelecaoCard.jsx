function SelecaoCard({ selecao }) {
  return (
    <div
      className="card"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "15px",
        padding: "18px",
        marginBottom: "16px",
        transition: ".2s",
      }}
    >
      <img
        src={selecao.bandeira}
        alt={selecao.nome}
        width="55"
        style={{
          borderRadius: "6px",
        }}
      />

      <div style={{ flex: 1 }}>
        <h3>{selecao.nome}</h3>

        <p
          style={{
            color: "#6B7280",
            marginTop: "6px",
          }}
        >
          Grupo {selecao.grupo}
        </p>
      </div>

      <span
        style={{
          background: "#DBEAFE",
          color: "#2563EB",
          padding: "6px 12px",
          borderRadius: "20px",
          fontWeight: "bold",
        }}
      >
        {selecao.sigla}
      </span>
    </div>
  );
}

export default SelecaoCard;