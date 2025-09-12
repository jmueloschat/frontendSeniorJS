import { useState } from "react";
import axios from "axios";

function ConsultarNota() {
  const [filtros, setFiltros] = useState({
    empresa: "",
    filial: "",
    numeroNota: "",
    serieNota: "",
    cliente: "",
  });

  const [dados, setDados] = useState([]);      // array retornado pela API
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFiltros((prev) => ({ ...prev, [id]: value }));
  };

  const consultar = async () => {
    setErro("");
    setCarregando(true);
    setDados([]);

    try {
      // Ajuste a URL para a sua rota real
      const resp = await axios.get(`http://localhost:8050/consulta/e440nfc/${filtros.empresa}/${filtros.filial}/${filtros.serieNota}/${filtros.numeroNota}/${filtros.cliente}`);

      // Garante array
      const payload = Array.isArray(resp.data.dados) ? resp.data.dados : [resp.data.dados];
      setDados(payload);
    } catch (e) {
      console.error(e);
      setErro(
        e?.response?.data?.message ||
          e?.message ||
          "Falha ao consultar notas."
      );
    } finally {
      setCarregando(false);
    }
  };

  // cabeçalhos dinâmicos, a partir do primeiro item
  const colunas = dados.length > 0 ? Object.keys(dados[0]) : [];

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h2>Consultar Nota</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 12,
          marginBottom: 16,
          background: "#fff",
          padding: 16,
          borderRadius: 8,
          boxShadow: "0 2px 8px rgba(0,0,0,.08)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label htmlFor="empresa">Empresa</label>
          <input
            id="empresa"
            value={filtros.empresa}
            onChange={handleChange}
            placeholder="Ex: 1"
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <label htmlFor="filial">Filial</label>
          <input
            id="filial"
            value={filtros.filial}
            onChange={handleChange}
            placeholder="Ex: 1"
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <label htmlFor="numeroNota">Número da Nota</label>
          <input
            id="numeroNota"
            type="number"
            value={filtros.numeroNota}
            onChange={handleChange}
            placeholder="Ex: 12345"
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <label htmlFor="serieNota">Série da Nota</label>
          <input
            id="serieNota"
            value={filtros.serieNota}
            onChange={handleChange}
            placeholder="Ex: 1, A1…"
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <label htmlFor="cliente">Cliente</label>
          <input
            id="cliente"
            value={filtros.cliente}
            onChange={handleChange}
            placeholder="Nome/ID do cliente"
          />
        </div>
      </div>

      <button
        onClick={consultar}
        disabled={carregando}
        style={{
          padding: "10px 16px",
          border: "none",
          borderRadius: 6,
          background: "#007bff",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        {carregando ? "Consultando..." : "Consultar"}
      </button>

      {erro && (
        <div
          style={{
            marginTop: 16,
            padding: 12,
            borderRadius: 6,
            background: "#ffe5e5",
            color: "#a40000",
          }}
        >
          {erro}
        </div>
      )}

      {/* Tabela */}
      {dados.length > 0 && (
        <div style={{ marginTop: 20, overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "#fff",
              borderRadius: 8,
              overflow: "hidden",
              boxShadow: "0 2px 8px rgba(0,0,0,.08)",
            }}
          >
            <thead>
              <tr style={{ background: "#f5f7fb" }}>
                {colunas.map((col) => (
                  <th
                    key={col}
                    style={{
                      textAlign: "left",
                      padding: 12,
                      borderBottom: "1px solid #e5e7eb",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dados.map((linha, idx) => (
                <tr key={idx}>
                  {colunas.map((col) => (
                    <td
                      key={col}
                      style={{
                        padding: 12,
                        borderBottom: "1px solid #f0f0f0",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {String(
                        typeof linha[col] === "object"
                          ? JSON.stringify(linha[col])
                          : linha[col] ?? ""
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: 8, fontSize: 12, color: "#666" }}>
            Registros: {dados.length}
          </div>
        </div>
      )}

      {!carregando && !erro && dados.length === 0 && (
        <p style={{ marginTop: 16, color: "#555" }}>
          Nenhum dado carregado. Preencha os filtros e clique em <b>Consultar</b>.
        </p>
      )}
    </div>
  );
}

export default ConsultarNota;
