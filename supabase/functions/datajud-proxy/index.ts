const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const DATAJUD_BASE = "https://api-publica.datajud.cnj.jus.br";
const DATAJUD_API_KEY = "APIKey cDZHYzlZa0JadVREZDJCendQbXY6SkJlTzNjLV9TRENyQk1RdnFKZGRQdw==";

// Major tribunals to search across
const TRIBUNAIS: Record<string, string> = {
  tjsp: "TJ São Paulo",
  tjrj: "TJ Rio de Janeiro",
  tjmg: "TJ Minas Gerais",
  tjrs: "TJ Rio Grande do Sul",
  tjpr: "TJ Paraná",
  tjsc: "TJ Santa Catarina",
  tjba: "TJ Bahia",
  tjpe: "TJ Pernambuco",
  tjce: "TJ Ceará",
  tjgo: "TJ Goiás",
  tjdft: "TJ Distrito Federal",
  tjes: "TJ Espírito Santo",
  tjma: "TJ Maranhão",
  tjpa: "TJ Pará",
  tjmt: "TJ Mato Grosso",
  tjms: "TJ Mato Grosso do Sul",
  tjal: "TJ Alagoas",
  tjrn: "TJ Rio Grande do Norte",
  tjpb: "TJ Paraíba",
  tjpi: "TJ Piauí",
  tjse: "TJ Sergipe",
  tjac: "TJ Acre",
  tjam: "TJ Amazonas",
  tjap: "TJ Amapá",
  tjro: "TJ Rondônia",
  tjrr: "TJ Roraima",
  tjto: "TJ Tocantins",
  trf1: "TRF 1ª Região",
  trf2: "TRF 2ª Região",
  trf3: "TRF 3ª Região",
  trf4: "TRF 4ª Região",
  trf5: "TRF 5ª Região",
  trf6: "TRF 6ª Região",
  trt1: "TRT 1ª Região",
  trt2: "TRT 2ª Região",
  trt3: "TRT 3ª Região",
  trt4: "TRT 4ª Região",
  trt5: "TRT 5ª Região",
  trt15: "TRT 15ª Região",
  tst: "TST",
  stj: "STJ",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { cpf_cnpj, tribunais, size } = await req.json();

    if (!cpf_cnpj || typeof cpf_cnpj !== "string") {
      return new Response(JSON.stringify({ error: "cpf_cnpj é obrigatório" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const doc = cpf_cnpj.replace(/\D/g, "");
    if (doc.length < 7) {
      return new Response(JSON.stringify({ error: "Número de documento/processo muito curto" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Select which tribunais to query (default: a smart subset)
    const selectedKeys: string[] = tribunais && Array.isArray(tribunais) && tribunais.length > 0
      ? tribunais
      : ["tjsp", "tjrj", "tjmg", "tjrs", "tjpr", "tjdft", "trf1", "trf2", "trf3", "trf4", "trf5", "trf6", "trt2", "trt15", "stj"];

    const queryBody = {
      size: size || 10,
      query: {
        match: {
          numeroProcesso: doc,
        },
      },
      _source: [
        "numeroProcesso",
        "classe",
        "assuntos",
        "tribunal",
        "dataAjuizamento",
        "grau",
        "orgaoJulgador",
        "movimentos",
        "formato",
      ],
    };

    const headers: Record<string, string> = {
      Authorization: DATAJUD_API_KEY,
      "Content-Type": "application/json",
    };

    // Query tribunais in parallel (batched to avoid overload)
    const allResults: any[] = [];
    const errors: string[] = [];

    const fetchTribunal = async (alias: string) => {
      try {
        const url = `${DATAJUD_BASE}/api_publica_${alias}/_search`;
        const res = await fetch(url, {
          method: "POST",
          headers,
          body: JSON.stringify(queryBody),
        });
        if (!res.ok) {
          const text = await res.text();
          errors.push(`${alias}: ${res.status} ${text.substring(0, 100)}`);
          return;
        }
        const data = await res.json();
        const hits = data?.hits?.hits || [];
        for (const hit of hits) {
          allResults.push({
            ...hit._source,
            _tribunal_alias: alias,
            _tribunal_nome: TRIBUNAIS[alias] || alias,
            _score: hit._score,
          });
        }
      } catch (e) {
        errors.push(`${alias}: ${e.message}`);
      }
    };

    // Process in batches of 5 to respect rate limits
    const BATCH_SIZE = 5;
    for (let i = 0; i < selectedKeys.length; i += BATCH_SIZE) {
      const batch = selectedKeys.slice(i, i + BATCH_SIZE);
      await Promise.all(batch.map(fetchTribunal));
    }

    // Sort by relevance score
    allResults.sort((a, b) => (b._score || 0) - (a._score || 0));

    return new Response(
      JSON.stringify({
        total: allResults.length,
        processos: allResults,
        tribunais_consultados: selectedKeys.length,
        errors: errors.length > 0 ? errors : undefined,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    console.error("DataJud proxy error:", err);
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
