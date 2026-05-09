const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const ESCAVADOR_BASE = "https://api.escavador.com/api/v2";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const token = Deno.env.get("ESCAVADOR_API_TOKEN");
  if (!token) {
    return new Response(JSON.stringify({ error: "ESCAVADOR_API_TOKEN não configurado" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const { action, cnpj, numero_cnj, cursor, limit } = await req.json();

    const escavadorHeaders: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      "X-Requested-With": "XMLHttpRequest",
      Accept: "application/json",
    };

    let url: string;

    switch (action) {
      case "processos_por_cnpj": {
        // Search processes where this CNPJ is involved
        const params = new URLSearchParams({ cpf_cnpj: cnpj });
        if (cursor) params.set("cursor", cursor);
        url = `${ESCAVADOR_BASE}/envolvido/processos?${params}`;
        break;
      }
      case "resumo_por_cnpj": {
        // Summary of processes for a CNPJ
        const params = new URLSearchParams({ cpf_cnpj: cnpj });
        url = `${ESCAVADOR_BASE}/envolvido/resumo?${params}`;
        break;
      }
      case "processo_por_numero": {
        // Get process details by CNJ number
        url = `${ESCAVADOR_BASE}/processos/numero_cnj/${encodeURIComponent(numero_cnj)}`;
        break;
      }
      case "movimentacoes": {
        // Get movements of a process
        const params = new URLSearchParams();
        if (cursor) params.set("cursor", cursor);
        if (limit) params.set("limit", String(limit));
        const qs = params.toString();
        url = `${ESCAVADOR_BASE}/processos/numero_cnj/${encodeURIComponent(numero_cnj)}/movimentacoes${qs ? `?${qs}` : ""}`;
        break;
      }
      default:
        return new Response(JSON.stringify({ error: `Ação desconhecida: ${action}` }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
    }

    const apiRes = await fetch(url, { headers: escavadorHeaders });
    const data = await apiRes.json();

    return new Response(JSON.stringify(data), {
      status: apiRes.status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Escavador proxy error:", err);
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
