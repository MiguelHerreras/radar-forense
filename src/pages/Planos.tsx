import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Check, Shield } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { formatCNPJ } from "@/lib/cnpj";
import type { MonitoringEntry } from "@/components/MonitoringTable";

const plans = [
  {
    name: "Essencial",
    price: "R$55",
    frequency: "monitoramento decendial",
    badge: null,
    subtitle: "Visibilidade inicial com acompanhamento enxuto",
    description:
      "Ideal para quem deseja mapear o cenário judicial e receber atualizações periódicas sem excesso de informação.",
    features: [
      "Relatório inicial completo",
      "Monitoramento decendial",
      "Alerta para novos processos",
      "Consolidado do período",
      "Histórico básico das consultas",
    ],
  },
  {
    name: "Profissional",
    price: "R$59",
    frequency: "monitoramento semanal",
    badge: "Popular",
    subtitle: "Equilíbrio entre controle e previsibilidade",
    description:
      "Indicado para clientes e empresas que precisam acompanhar novas ações e movimentações relevantes com frequência adequada para a tomada de decisão.",
    features: [
      "Relatório inicial completo",
      "Monitoramento semanal",
      "Alerta para novos processos",
      "Alerta para movimentações relevantes",
      "Consolidado semanal",
      "Histórico consolidado",
    ],
  },
  {
    name: "Prioritário",
    price: "R$69",
    frequency: "monitoramento diário",
    badge: "Mais completo",
    subtitle: "Acompanhamento mais próximo para cenários sensíveis",
    description:
      "Recomendado para clientes com maior exposição judicial, maior volume de processos ou necessidade de resposta mais rápida.",
    features: [
      "Relatório inicial completo",
      "Monitoramento diário",
      "Alerta para novos processos",
      "Alerta para movimentações críticas",
      "Consolidado recorrente",
      "Prioridade operacional",
    ],
  },
];

const Planos = () => {
  const navigate = useNavigate();
  const [lead, setLead] = useState<{ cnpj: string; email: string; companyName?: string } | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("monitorDJE_lead");
    if (stored) {
      setLead(JSON.parse(stored));
    }
  }, []);

  const freqMap: Record<string, string> = {
    Essencial: "decendial",
    Profissional: "semanal",
    Prioritário: "diario",
  };

  const handleSubscribe = (planName: string) => {
    if (!lead) {
      toast({
        title: "Preencha o cadastro primeiro",
        description: "Volte à página inicial para informar o CNPJ e o e-mail responsável.",
        variant: "destructive",
      });
      navigate("/");
      return;
    }

    const existing: MonitoringEntry[] = JSON.parse(localStorage.getItem("monitorDJE_entries") || "[]");
    const alreadyExists = existing.some((entry) => entry.cnpj === lead.cnpj);

    if (!alreadyExists) {
      const newEntry: MonitoringEntry = {
        id: crypto.randomUUID(),
        cnpj: lead.cnpj,
        companyName: lead.companyName || "",
        frequency: freqMap[planName] || "semanal",
        status: "ativo",
        lastCheck: new Date().toLocaleDateString("pt-BR"),
        alerts: 0,
      };

      const updated = [...existing, newEntry];
      localStorage.setItem("monitorDJE_entries", JSON.stringify(updated));
    }

    toast({
      title: "Plano registrado",
      description: `Plano ${planName} registrado para o CNPJ ${formatCNPJ(lead.cnpj)}. O responsável será contatado em ${lead.email}.`,
    });

    sessionStorage.setItem(
      "radarForense_selection",
      JSON.stringify({
        planName,
        frequency: freqMap[planName] || "semanal",
      }),
    );

    navigate("/relatorio-inicial");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 px-4 py-12">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="space-y-4 text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Escolha o nível de acompanhamento ideal</h1>
            <p className="mx-auto max-w-3xl text-muted-foreground">
              O Radar Forense combina varredura processual, monitoramento recorrente e alertas inteligentes
              para manter você informado sobre novos processos e movimentações relevantes.
            </p>
            <p className="mx-auto max-w-3xl text-sm text-muted-foreground">
              Todo cliente recebe um Relatório Inicial Completo. Depois disso, o acompanhamento continua com
              alertas de novidade e consolidados periódicos, sem repetição inútil.
            </p>
            {lead ? (
              <div className="inline-flex rounded-full border bg-card px-4 py-2 text-sm text-muted-foreground">
                Cliente em análise: {formatCNPJ(lead.cnpj)} | contato principal: {lead.email}
              </div>
            ) : (
              <Button variant="ghost" size="sm" className="gap-1" onClick={() => navigate("/")}>
                <ArrowLeft className="h-4 w-4" /> Voltar e informar CNPJ
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`flex flex-col ${plan.badge === "Popular" ? "border-primary/50 shadow-md" : ""}`}
              >
                <CardHeader className="space-y-4 text-left">
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    {plan.badge && <Badge variant="secondary">{plan.badge}</Badge>}
                  </div>
                  <CardDescription className="text-sm font-medium text-primary">{plan.subtitle}</CardDescription>
                  <p className="text-sm leading-relaxed text-muted-foreground">{plan.description}</p>
                  <div>
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="ml-2 text-sm text-muted-foreground">/mês por cliente</span>
                  </div>
                  <div className="text-sm text-muted-foreground">{plan.frequency}</div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => handleSubscribe(plan.name)}
                    className="w-full gap-2"
                    variant={plan.badge === "Popular" ? "default" : "outline"}
                    size="lg"
                  >
                    <Shield className="h-4 w-4" />
                    Escolher {plan.name}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Como funciona a entrega</CardTitle>
              <CardDescription>
                A lógica do produto combina linha de base, alerta inteligente e consolidado periódico.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-4">
              <div className="rounded-xl border bg-card p-4">
                <h3 className="font-semibold">1. Relatório inicial</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  O sistema gera um panorama completo dos processos localizados no momento da adesão.
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <h3 className="font-semibold">2. Linha de base</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Cada processo passa a ter um estado salvo para comparar mudanças nas próximas consultas.
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <h3 className="font-semibold">3. Alertas</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  O cliente recebe notificações sobre processos novos e movimentações relevantes.
                </p>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <h3 className="font-semibold">4. Consolidado</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  O resumo diário, semanal ou decendial mostra apenas o que mudou no período.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/modelos">Ver modelos de relatório e alerta</Link>
            </Button>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Planos;
