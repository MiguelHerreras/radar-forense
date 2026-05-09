import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  FileSearch,
  Loader2,
  Scale,
  ShieldCheck,
} from "lucide-react";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buscarProcessosPorCNPJ, buscarResumoPorCNPJ, type EscavadorProcesso } from "@/lib/escavador";
import { formatCNPJ } from "@/lib/cnpj";
import { appendOperationalLog } from "@/lib/operationalLogs";
import { toast } from "@/hooks/use-toast";

type Lead = {
  cnpj: string;
  email: string;
  companyName?: string;
};

type Selection = {
  planName: string;
  frequency: string;
};

const classifyCriticality = (processo: EscavadorProcesso) => {
  const lastUpdate = `${processo.data_ultima_movimentacao || ""}`.toLowerCase();
  const assunto = `${processo.fontes?.[0]?.capa?.assunto || ""}`.toLowerCase();

  if (
    lastUpdate.includes("sentença") ||
    lastUpdate.includes("citação") ||
    lastUpdate.includes("bloqueio") ||
    lastUpdate.includes("penhora") ||
    assunto.includes("execução")
  ) {
    return "Alta";
  }

  if (lastUpdate.includes("despacho") || lastUpdate.includes("petição") || lastUpdate.includes("juntada")) {
    return "Média";
  }

  return "Baixa";
};

const buildPublicErrorMessage = (rawError: string) => {
  const normalized = rawError.toLowerCase();

  if (normalized.includes("saldo") || normalized.includes("crédito") || normalized.includes("credito")) {
    return "A consulta não pôde ser concluída neste momento. Nossa equipe já pode verificar a indisponibilidade e retomar em seguida.";
  }

  return "A análise inicial não pôde ser finalizada agora. Tente novamente em instantes ou aguarde contato da equipe.";
};

const RelatorioInicial = () => {
  const navigate = useNavigate();
  const [lead, setLead] = useState<Lead | null>(null);
  const [selection, setSelection] = useState<Selection | null>(null);
  const [processos, setProcessos] = useState<EscavadorProcesso[]>([]);
  const [resumo, setResumo] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const storedLead = sessionStorage.getItem("monitorDJE_lead");
    const storedSelection = sessionStorage.getItem("radarForense_selection");

    if (!storedLead || !storedSelection) {
      navigate("/");
      return;
    }

    const parsedLead = JSON.parse(storedLead) as Lead;
    const parsedSelection = JSON.parse(storedSelection) as Selection;
    setLead(parsedLead);
    setSelection(parsedSelection);

    const load = async () => {
      setLoading(true);
      setError("");

      try {
        const [processosResult, resumoResult] = await Promise.all([
          buscarProcessosPorCNPJ(parsedLead.cnpj),
          buscarResumoPorCNPJ(parsedLead.cnpj).catch(() => null),
        ]);

        setProcessos(processosResult.items || []);
        setResumo(resumoResult);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Falha ao consultar a API.";
        setError(message);
        appendOperationalLog({
          source: "escavador",
          title: "Falha na consulta do relatório inicial",
          message,
          severity: "error",
          context: {
            cnpj: parsedLead.cnpj,
            planName: parsedSelection.planName,
            frequency: parsedSelection.frequency,
          },
        });
        toast({
          title: "Não foi possível gerar o relatório inicial",
          description: "A consulta está temporariamente indisponível.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [navigate]);

  const criticos = useMemo(
    () => processos.filter((processo) => classifyCriticality(processo) === "Alta").length,
    [processos],
  );

  const comMovimentacao = useMemo(
    () => processos.filter((processo) => processo.quantidade_movimentacoes > 0).length,
    [processos],
  );

  const recommendation = useMemo(() => {
    if (processos.length === 0) {
      return "Nenhum processo foi localizado no momento. O monitoramento continua ativo para capturar novos registros nas próximas consultas.";
    }

    if (criticos > 0) {
      return "Há processos com potencial de urgência. Recomendamos leitura imediata dos casos classificados como de alta criticidade e acompanhamento recorrente das novas movimentações.";
    }

    return "O cenário inicial está mapeado. O próximo passo é manter o acompanhamento no plano escolhido e concentrar a revisão humana nos casos com maior volume de movimentações.";
  }, [criticos, processos.length]);

  if (!lead || !selection) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="px-4 py-12">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">Relatório Inicial Completo</h1>
              <p className="max-w-3xl text-muted-foreground">
                Esta tela já está integrada ao processo de busca. O Radar Forense consulta a API do Escavador
                com o CNPJ informado, organiza os processos encontrados e prepara a base para os alertas do plano escolhido.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/planos">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar aos planos
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Cliente</CardDescription>
                <CardTitle className="text-lg">{lead.companyName || "Cliente em análise"}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{formatCNPJ(lead.cnpj)}</CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Plano escolhido</CardDescription>
                <CardTitle className="text-lg">{selection.planName}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{selection.frequency}</CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Processos localizados</CardDescription>
                <CardTitle className="text-lg">{loading ? "..." : processos.length}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">Base inicial do acompanhamento</CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Eventos com atenção</CardDescription>
                <CardTitle className="text-lg">{loading ? "..." : criticos}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">Casos com sinal de urgência</CardContent>
            </Card>
          </div>

          {loading ? (
            <Card>
              <CardContent className="flex items-center gap-3 py-12 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                Consultando a API e montando o relatório inicial...
              </CardContent>
            </Card>
          ) : error ? (
            <Card className="border-destructive/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <AlertTriangle className="h-5 w-5" />
                  Consulta temporariamente indisponível
                </CardTitle>
                <CardDescription>
                  Não foi possível concluir a consulta neste momento.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-muted-foreground">
                <p>{buildPublicErrorMessage(error)}</p>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileSearch className="h-5 w-5 text-primary" />
                      Panorama inicial
                    </CardTitle>
                    <CardDescription>
                      O sistema consolida os processos existentes para formar a linha de base do cliente.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="rounded-xl border p-4">
                        <div className="text-xs uppercase tracking-wide text-muted-foreground">Com movimentação</div>
                        <div className="mt-2 text-2xl font-semibold">{comMovimentacao}</div>
                      </div>
                      <div className="rounded-xl border p-4">
                        <div className="text-xs uppercase tracking-wide text-muted-foreground">Alta criticidade</div>
                        <div className="mt-2 text-2xl font-semibold">{criticos}</div>
                      </div>
                      <div className="rounded-xl border p-4">
                        <div className="text-xs uppercase tracking-wide text-muted-foreground">Contato principal</div>
                        <div className="mt-2 text-sm font-medium">{lead.email}</div>
                      </div>
                    </div>

                    <div className="rounded-xl border p-4">
                      <div className="flex items-center gap-2 font-semibold">
                        <ShieldCheck className="h-4 w-4 text-primary" />
                        Recomendação inicial
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{recommendation}</p>
                    </div>

                    {resumo && (
                      <div className="rounded-xl border p-4">
                        <div className="font-semibold">Resumo adicional da API</div>
                        <pre className="mt-3 overflow-auto rounded-lg bg-muted p-3 text-xs text-muted-foreground">
                          {JSON.stringify(resumo, null, 2)}
                        </pre>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5 text-primary" />
                      Próximo ciclo
                    </CardTitle>
                    <CardDescription>
                      A partir desta linha de base, o sistema passa a reportar apenas novidades.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm text-muted-foreground">
                    <div className="rounded-xl border p-4">
                      <div className="font-medium text-foreground">O que será avisado</div>
                      <ul className="mt-2 space-y-2">
                        <li>Novos processos localizados para o CNPJ monitorado</li>
                        <li>Movimentações novas em processos já existentes</li>
                        <li>Eventos com alta criticidade, como despacho, bloqueio ou sentença</li>
                      </ul>
                    </div>
                    <div className="rounded-xl border p-4">
                      <div className="font-medium text-foreground">Frequência configurada</div>
                      <p className="mt-2">
                        O plano <strong>{selection.planName}</strong> seguirá o ritmo <strong>{selection.frequency}</strong>.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Scale className="h-5 w-5 text-primary" />
                    Processos encontrados
                  </CardTitle>
                  <CardDescription>
                    Resultado direto da consulta à API, organizado para leitura inicial.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {processos.length === 0 ? (
                    <div className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
                      Nenhum processo foi localizado para este CNPJ no momento.
                    </div>
                  ) : (
                    processos.map((processo) => {
                      const fonte = processo.fontes?.[0];
                      const capa = fonte?.capa;
                      const criticidade = classifyCriticality(processo);

                      return (
                        <div key={processo.numero_cnj} className="rounded-2xl border p-5">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <div className="font-mono text-sm">{processo.numero_cnj}</div>
                              <div className="mt-1 text-sm text-muted-foreground">
                                {fonte?.sigla || "Fonte não informada"} | {fonte?.descricao || "Sem descrição"}
                              </div>
                            </div>
                            <Badge variant={criticidade === "Alta" ? "destructive" : criticidade === "Média" ? "secondary" : "outline"}>
                              {criticidade}
                            </Badge>
                          </div>

                          <div className="mt-4 grid gap-4 md:grid-cols-4">
                            <div>
                              <div className="text-xs uppercase tracking-wide text-muted-foreground">Polo ativo</div>
                              <div className="mt-1 text-sm">{processo.titulo_polo_ativo || "Não informado"}</div>
                            </div>
                            <div>
                              <div className="text-xs uppercase tracking-wide text-muted-foreground">Polo passivo</div>
                              <div className="mt-1 text-sm">{processo.titulo_polo_passivo || "Não informado"}</div>
                            </div>
                            <div>
                              <div className="text-xs uppercase tracking-wide text-muted-foreground">Classe / assunto</div>
                              <div className="mt-1 text-sm">{capa?.classe || "Não informado"} / {capa?.assunto || "Não informado"}</div>
                            </div>
                            <div>
                              <div className="text-xs uppercase tracking-wide text-muted-foreground">Última movimentação</div>
                              <div className="mt-1 text-sm">{processo.data_ultima_movimentacao || "Não informado"}</div>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default RelatorioInicial;
