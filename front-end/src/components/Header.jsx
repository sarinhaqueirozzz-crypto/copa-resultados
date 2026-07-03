import { FaFutbol } from "react-icons/fa";

function Header() {
  return (
    <header
      style={{
        background: "linear-gradient(135deg, #1D4ED8, #2563EB)",
        borderRadius: "22px",
        padding: "40px",
        marginBottom: "35px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
        boxShadow: "0 18px 40px rgba(37,99,235,.25)"
      }}
    >
      <div>
        <span
          style={{
            display: "inline-block",
            background: "rgba(255,255,255,.15)",
            padding: "8px 16px",
            borderRadius: "20px",
            fontSize: "14px",
            fontWeight: "600",
            marginBottom: "18px"
          }}
        >
          FIFA World Cup Dashboard
        </span>

        <h1
          style={{
            margin: 0,
            color: "white",
            fontSize: "42px",
            fontWeight: "700"
          }}
        >
          Central da Copa
        </h1>

        <p
          style={{
            marginTop: "14px",
            color: "#E5E7EB",
            fontSize: "17px",
            maxWidth: "520px",
            lineHeight: "1.6"
          }}
        >
          Acompanhe grupos, classificação, seleções e partidas em uma única
          plataforma.
        </p>
      </div>

      <div
        style={{
          width: "95px",
          height: "95px",
          borderRadius: "50%",
          background: "rgba(255,255,255,.15)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <FaFutbol size={42} />
      </div>
    </header>
  );
}

export default Header;