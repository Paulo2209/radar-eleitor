export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const uf = searchParams.get("uf") || "RJ";

    const url = `https://dadosabertos.tse.jus.br/.../candidatos_${uf}.json`; // ajustar depois

    const response = await fetch(url);

    const text = await response.text();

    // 🚨 se vier XML ou erro
    if (!response.ok || text.startsWith("<")) {
      throw new Error("TSE fora do ar");
    }

    const data = JSON.parse(text);

    return Response.json(data.slice(0, 20)); // limita resultados
  } catch (error) {
    console.error("ERRO API:", error);

    // ✅ fallback inteligente
    return Response.json([
      {
        nm_urna_candidato: "Sistema temporariamente indisponível",
        sg_partido: "--",
        sg_uf: "N/A",
      },
    ]);
  }
}