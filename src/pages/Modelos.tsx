import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, FileText, ShieldAlert } from "lucide-react";

const processos = [
  {
    numero: "1002481-11.2025.8.26.0100",
    tribunal: "TJSP - 12ª Vara Cível",
    assunto: "Rescisão contratual c/c indenização",
    fase: "Fase postulatória",
    movimentacao: "Despacho determinando manifestação em 5 dias",
    criticidade: "Alta",
  },
  {
    numero: "0019224-77.2024.5.02.0041",
    tribunal: "TRT2 - 41ª Vara do Trabalho",
    assunto: "Horas extras e verbas rescisórias",
    fase: "Instrução",
    movimentacao: "Petição da reclamada juntada",
    criticidade: "Média",
  },
  {
    numero: "5007821-34.2025.4.03.6100",
    tribunal: "TRF3 - 3ª Vara Federal",
    assunto: "Execução fiscal",
    fase: "Cumprimento / constrição patrimonial",
    movimentacao: "Nova certidão com indicação de bloqueio",
    criticidade: "Alta",
  },
];

const alertas = [
  {
    tipo: "Novo processo localizado",
    detalhe: "Foi identificado um novo processo no TJSP vinculado ao CNPJ monitorado.",
    acao: "Recomendamos leitura inicial para classificação de risco e definição dos próximos passos.",
  },
  {
    tipo: "Movimentação relevante",
    detalhe: "Despacho publicado com prazo de manifestação em 5 dias.",
    acao: "Priorizar a análise do processo e validar a necessidade de resposta imediata.",
  },
  {
    tipo: "Evento crítico",
    detalhe: "Certidão indica tentativa de bloqueio em execução fiscal.",
    acao: "Avaliar estratégia defensiva, garantia do juízo e urgência da atuação.",
  },
];

const Modelos = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="px-4 py-12">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="space-y-3 text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Modelos de entrega do Radar Forense</h1>
            <p className="mx-auto max-w-3xl text-muted-foreground">
              Esta tela demonstra como o produto pode apresentar o relatório inicial, os alertas inteligentes
              e o consolidado periódico sem repetir o mesmo conteúdo a cada ciclo.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-primary" />
                  <div>
                    <CardTitle>Relatório Inicial Completo</CardTitle>
                    <CardDescription>Fotografia integral do cenário judicial do cliente.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-4">
                  <div className="rounded-xl border p-4">
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Cliente</div>
                    <div className="mt-2 font-semibold">Construtora Atlas Ltda.</div>
                  </div>
                  <div className="rounded-xl border p-4">
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Documento</div>
                    <div className="mt-2 font-semibold">12.345.678/0001-90</div>
                  </div>
                  <div className="rounded-xl border p-4">
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Processos</div>
                    <div className="mt-2 font-semibold">3 localizados</div>
                  </div>
                  <div className="rounded-xl border p-4">
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Prioridade</div>
                    <div className="mt-2 font-semibold">2 casos críticos</div>
                  </div>
                </div>

                <div className="rounded-xl border p-5">
                  <h3 className="font-semibold">Resumo executivo</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Foram localizados três processos relevantes, com exposição concentrada em matéria cível,
                    trabalhista e execução fiscal. Dois eventos exigem leitura imediata e um caso segue em
                    monitoramento de rotina.
                  </p>
                </div>

                <div className="space-y-4">
                  {processos.map((processo) => (
                    <div key={processo.numero} className="rounded-xl border p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="font-semibold">{processo.numero}</div>
                          <div className="text-sm text-muted-foreground">{processo.tribunal}</div>
                        </div>
                        <Badge variant={processo.criticidade === "Alta" ? "destructive" : "secondary"}>
                          {processo.criticidade}
                        </Badge>
                      </div>
                      <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        <div>
                          <div className="text-xs uppercase tracking-wide text-muted-foreground">Assunto</div>
                          <div className="mt-1 text-sm">{processo.assunto}</div>
                        </div>
                        <div>
                          <div className="text-xs uppercase tracking-wide text-muted-foreground">Fase</div>
                          <div className="mt-1 text-sm">{processo.fase}</div>
                        </div>
                        <div>
                          <div className="text-xs uppercase tracking-wide text-muted-foreground">Última movimentação</div>
                          <div className="mt-1 text-sm">{processo.movimentacao}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Bell className="h-5 w-5 text-primary" />
                    <div>
                      <CardTitle>Alertas inteligentes</CardTitle>
                      <CardDescription>Mensagens curtas, acionáveis e classificadas por relevância.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {alertas.map((alerta) => (
                    <div key={alerta.tipo} className="rounded-xl border p-4">
                      <div className="font-semibold">{alerta.tipo}</div>
                      <p className="mt-2 text-sm text-muted-foreground">{alerta.detalhe}</p>
                      <p className="mt-3 text-sm font-medium text-primary">{alerta.acao}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <ShieldAlert className="h-5 w-5 text-primary" />
                    <div>
                      <CardTitle>Consolidado do período</CardTitle>
                      <CardDescription>Resumo do que mudou sem repetir o relatório-base.</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-xl border p-4">
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Período analisado</div>
                    <div className="mt-2 font-semibold">01/04/2026 a 10/04/2026</div>
                  </div>
                  <div className="rounded-xl border p-4">
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Novidades</div>
                    <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                      <li>1 novo processo localizado no TJSP</li>
                      <li>2 processos com movimentação relevante</li>
                      <li>1 evento crítico com necessidade de leitura imediata</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border p-4">
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Mensagem ao cliente</div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      No período analisado, identificamos um novo processo e duas movimentações relevantes.
                      Recomendamos priorizar a análise do despacho com prazo e da execução fiscal com
                      indício de bloqueio.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Modelos;
