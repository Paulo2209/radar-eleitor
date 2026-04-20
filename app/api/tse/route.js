export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const uf = searchParams.get("uf") || "RJ";

  try {
    const response = await fetch(
      `https://divulgacandcontas.tse.jus.br/divulga/rest/v1/candidatura/buscar?sg_uf=${uf}&ano_eleicao=2022`,
      {
        headers: { "User-Agent": "Mozilla/5.0" },
        cache: "no-store",
      }
    );

    const text = await response.text();

    // 🚨 evita XML e erro do TSE
    if (!response.ok || text.startsWith("<")) {
      throw new Error("TSE instável");
    }

    const data = JSON.parse(text);

    return Response.json(data.candidatos || []);
  } catch (err) {
    console.error("ERRO API:", err);

    // 🔥 nunca quebra
    return Response.json([
      {
        sq_candidato: "fallback",
        nm_urna_candidato: "Sistema temporariamente indisponível",
        nr_candidato: "--",
        sg_partido: "--",
        ds_cargo: "Indisponível",
        sg_uf: uf,
      },
    ]);
  }
}