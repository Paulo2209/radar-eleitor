{loading && (
  <p className="text-blue-600 font-semibold">🔄 Buscando dados...</p>
)}

{!loading && candidatos.length === 0 && (
  <p className="text-gray-500">Nenhum candidato encontrado.</p>
)}