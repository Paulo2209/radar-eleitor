"use client";

import { useState } from "react";

export default function Home() {
  const [estado, setEstado] = useState("RJ");
  const [candidatos, setCandidatos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function buscar() {
    setLoading(true);

    const res = await fetch(`/api/tse?uf=${estado}`);
    const data = await res.json();

    setCandidatos(data);
    setLoading(false);
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Radar do Eleitor</h1>

      <div className="flex gap-2 mb-4">
        <select
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          className="border p-2"
        >
          <option>RJ</option>
          <option>SP</option>
          <option>MG</option>
          <option>BA</option>
        </select>

        <button
          onClick={buscar}
          className="bg-blue-600 text-white px-4 py-2"
        >
          Buscar
        </button>
      </div>

      {loading && <p>Carregando...</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {candidatos.map((c, i) => (
          <div key={i} className="border p-4 rounded shadow">
            <h2 className="font-bold text-lg">
              {c.nm_urna_candidato}
            </h2>
            <p>Partido: {c.sg_partido}</p>
            <p>UF: {c.sg_uf}</p>

            <button className="mt-2 text-blue-600 underline">
              Ver detalhes
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}