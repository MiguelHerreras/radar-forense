const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export interface EscavadorProcesso {
  numero_cnj: string;
  titulo_polo_ativo: string;
  titulo_polo_passivo: string;
  ano_inicio: number;
  data_inicio: string;
  data_ultima_movimentacao: string;
  quantidade_movimentacoes: number;
  fontes: Array<{
    sigla: string;
    descricao: string;
    grau_formatado: string;
    capa?: {
      classe: string;
      assunto: string;
      area: string;
      situacao: string;
      valor_causa?: { valor_formatado: string };
    };
  }>;
}

export interface EscavadorMovimentacao {
  id: number;
  data: string;
  tipo: string;
  conteudo: string;
  fonte: {
    sigla: string;
    grau_formatado: string;
  };
}

async function invokeEscavador(body: Record<string, unknown>) {
  const response = await fetch(`${SUPABASE_URL}/functions/v1/escavador-proxy`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
    },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data?.error || data?.message || `Erro ${response.status} ao consultar a integração.`);
  }

  return data;
}

export async function buscarProcessosPorCNPJ(cnpj: string, cursor?: string) {
  const data = await invokeEscavador({ action: "processos_por_cnpj", cnpj, cursor });
  return data as {
    envolvido_encontrado: { nome: string; tipo_pessoa: string; quantidade_processos: number };
    items: EscavadorProcesso[];
    links?: { next?: string };
  };
}

export async function buscarResumoPorCNPJ(cnpj: string) {
  return invokeEscavador({ action: "resumo_por_cnpj", cnpj });
}

export async function buscarProcessoPorNumero(numero_cnj: string) {
  const data = await invokeEscavador({ action: "processo_por_numero", numero_cnj });
  return data as EscavadorProcesso;
}

export async function buscarMovimentacoes(numero_cnj: string, cursor?: string, limit?: number) {
  const data = await invokeEscavador({ action: "movimentacoes", numero_cnj, cursor, limit });
  return data as {
    items: EscavadorMovimentacao[];
    links?: { next?: string };
    paginator?: { per_page: number };
  };
}
