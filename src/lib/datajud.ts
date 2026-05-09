import { supabase } from "@/integrations/supabase/client";

export interface DataJudProcesso {
  numeroProcesso: string;
  tribunal: string;
  dataAjuizamento: string;
  grau: string;
  classe: { codigo: number; nome: string };
  assuntos: Array<{ codigo: number; nome: string }>;
  orgaoJulgador: { codigo: number; nome: string; codigoMunicipioIBGE?: number };
  movimentos: Array<{
    codigo: number;
    nome: string;
    dataHora: string;
    complementosTabelados?: Array<{ descricao: string; nome: string }>;
  }>;
  formato?: { codigo: number; nome: string };
  _tribunal_alias: string;
  _tribunal_nome: string;
  _score: number;
}

export interface DataJudResponse {
  total: number;
  processos: DataJudProcesso[];
  tribunais_consultados: number;
  errors?: string[];
}

export async function buscarProcessosDataJud(cpf_cnpj: string, tribunais?: string[], size?: number): Promise<DataJudResponse> {
  const { data, error } = await supabase.functions.invoke("datajud-proxy", {
    body: { cpf_cnpj, tribunais, size },
  });
  if (error) throw new Error(error.message);
  if (data?.error) throw new Error(data.error);
  return data as DataJudResponse;
}
