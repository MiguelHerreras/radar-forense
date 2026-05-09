import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Bell,
  CheckCircle,
  Clock,
  Eye,
  FileText,
  Loader2,
  Lock,
  Search,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import Header from "@/components/Header";
import BrandLogo from "@/components/BrandLogo";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { formatCNPJ, validateCNPJ } from "@/lib/cnpj";

const features = [
  {
    icon: Eye,
    title: "Varredura processual",
    description: "Localize processos relacionados ao cliente e organize a leitura inicial em um único painel.",
  },
  {
    icon: Bell,
    title: "Alertas relevantes",
    description: "Destaque intimações, citações, despachos e sinais de urgência para priorização rápida.",
  },
  {
    icon: BarChart3,
    title: "Diagnóstico estratégico",
    description: "Transforme dados dispersos em um parecer preliminar com riscos, oportunidades e próximos passos.",
  },
  {
    icon: Lock,
    title: "Base segura",
    description: "Integre fontes confiáveis, mantenha rastreabilidade e preserve a revisão humana antes da entrega.",
  },
];

const steps = [
  { number: "01", title: "Informe o cliente", description: "Cadastre o CNPJ e o e-mail responsável para iniciar a análise." },
  { number: "02", title: "Escolha a esteira", description: "Selecione o plano de diagnóstico ou monitoramento adequado ao caso." },
  { number: "03", title: "Receba a leitura inicial", description: "Organize processos, urgências e próximos passos com mais rapidez." },
];

const benefits = [
  { icon: Clock, text: "Reduza o tempo gasto na triagem inicial" },
  { icon: Zap, text: "Centralize busca, leitura e monitoramento" },
  { icon: FileText, text: "Entregue diagnósticos mais claros ao cliente" },
  { icon: Shield, text: "Mantenha revisão humana antes de recomendar" },
  { icon: Users, text: "Padronize a operação do escritório" },
  { icon: Search, text: "Transforme monitoramento em serviço recorrente" },
];

async function fetchWithRetry(url: string, retries = 3, delayMs = 500): Promise<Response> {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return res;
    } catch {
      // retry
    }

    if (i < retries - 1) {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  throw new Error("Falha na busca");
}

async function lookupCNPJ(cleaned: string): Promise<string> {
  try {
    const res = await fetchWithRetry(`https://brasilapi.com.br/api/cnpj/v1/${cleaned}`, 3, 500);
    const data = await res.json();
    if (data.razao_social || data.nome_fantasia) return data.razao_social || data.nome_fantasia;
  } catch {
    // fallback
  }

  try {
    const res = await fetchWithRetry(`https://publica.cnpj.ws/cnpj/${cleaned}`, 2, 500);
    const data = await res.json();
    if (data.razao_social || data.estabelecimento?.nome_fantasia) {
      return data.razao_social || data.estabelecimento.nome_fantasia;
    }
  } catch {
    // exhausted
  }

  throw new Error("Não foi possível encontrar dados para este CNPJ.");
}

const Index = () => {
  const navigate = useNavigate();
  const [cnpj, setCnpj] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [loadingName, setLoadingName] = useState(false);
  const [cnpjError, setCnpjError] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const handleCnpjChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const masked = formatCNPJ(e.target.value);
    setCnpj(masked);
    setCompanyName("");
    setCnpjError("");
  };

  const triggerLookup = useCallback((cleaned: string) => {
    if (abortRef.current) abortRef.current.abort();

    const controller = new AbortController();
    abortRef.current = controller;
    setLoadingName(true);
    setCompanyName("");
    setCnpjError("");

    lookupCNPJ(cleaned)
      .then((name) => {
        if (!controller.signal.aborted) setCompanyName(name);
      })
      .catch((err) => {
        if (!controller.signal.aborted) setCnpjError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingName(false);
      });
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    const cleaned = cnpj.replace(/\D/g, "");
    if (cleaned.length === 14) {
      if (!validateCNPJ(cleaned)) {
        setCnpjError("CNPJ inválido. Verifique os dígitos informados.");
        return;
      }

      debounceRef.current = setTimeout(() => triggerLookup(cleaned), 1000);
    }

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [cnpj, triggerLookup]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = cnpj.replace(/\D/g, "");

    if (!cleaned || !validateCNPJ(cleaned)) {
      setCnpjError("CNPJ inválido. Verifique os dígitos informados.");
      return;
    }

    if (!email || !email.includes("@")) {
      toast({ title: "E-mail inválido", description: "Informe um e-mail válido.", variant: "destructive" });
      return;
    }

    sessionStorage.setItem("monitorDJE_lead", JSON.stringify({ cnpj: cleaned, email, companyName }));
    navigate("/planos");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <section className="relative overflow-hidden py-20 sm:py-28 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />

        <div className="container relative z-10 mx-auto max-w-4xl space-y-8 text-center">
          <div className="flex justify-center">
            <div className="rounded-[2rem] border border-white/50 bg-white/80 p-4 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur">
              <BrandLogo />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Zap className="h-4 w-4" />
            Inteligência processual para decidir melhor
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Enxergue o <span className="text-gradient">cenário judicial</span> antes que ele vire urgência
          </h1>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            O Radar Forense ajuda a localizar processos, organizar informações relevantes e estruturar
            o diagnóstico processual estratégico do cliente.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="h-14 gap-2 rounded-full px-8 text-base shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/30"
              onClick={() => document.getElementById("cadastro")?.scrollIntoView({ behavior: "smooth" })}
            >
              Iniciar análise <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 gap-2 rounded-full px-8 text-base transition-all duration-300 hover:scale-105"
              onClick={() => document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" })}
            >
              Como funciona
            </Button>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-14 space-y-3 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Fluxo objetivo</span>
            <h2 className="text-3xl font-bold sm:text-4xl">Como funciona</h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="group relative rounded-2xl border bg-card p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="absolute right-6 top-4 text-5xl font-black text-primary/15 transition-colors group-hover:text-primary/25">
                  {step.number}
                </div>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  {i === 0 && <Search className="h-6 w-6" />}
                  {i === 1 && <FileText className="h-6 w-6" />}
                  {i === 2 && <Bell className="h-6 w-6" />}
                </div>
                <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/50 py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-14 space-y-3 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Capacidades</span>
            <h2 className="text-3xl font-bold sm:text-4xl">O que o Radar Forense entrega</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="group border-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
              >
                <CardContent className="flex gap-5 p-8">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-bold">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-14 space-y-3 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Valor prático</span>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Por que escolher o <span className="text-gradient">Radar Forense</span>?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit.text}
                className="group flex items-center gap-4 rounded-xl border bg-card p-5 transition-all duration-300 hover:border-primary/20 hover:bg-primary/5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <benefit.icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium">{benefit.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cadastro" className="bg-muted/50 py-20 px-4">
        <div className="container mx-auto max-w-md">
          <Card className="overflow-hidden border-0 shadow-2xl shadow-primary/10">
            <div className="h-1.5 bg-gradient-to-r from-primary via-primary/80 to-primary/60" />
            <CardContent className="space-y-6 p-8">
              <div className="space-y-2 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <Shield className="h-7 w-7 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Inicie a análise do cliente</h2>
                <p className="text-sm text-muted-foreground">
                  Informe o CNPJ e o e-mail responsável para seguir para a etapa de planos e monitoramento.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">CNPJ</label>
                  <Input
                    placeholder="00.000.000/0000-00"
                    value={cnpj}
                    onChange={handleCnpjChange}
                    maxLength={18}
                    className={`h-12 rounded-xl transition-all duration-200 ${cnpjError ? "border-destructive ring-2 ring-destructive/20" : "focus:ring-2 focus:ring-primary/20"}`}
                  />
                  {cnpjError && (
                    <p className="flex items-center gap-1.5 text-sm font-medium text-destructive">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-destructive" />
                      {cnpjError}
                    </p>
                  )}
                  {loadingName && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      Buscando empresa...
                    </div>
                  )}
                  {companyName && !loadingName && (
                    <div className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/5 p-3">
                      <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate text-sm font-medium text-foreground">{companyName}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold">E-mail responsável</label>
                  <Input
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 rounded-xl transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <Button
                  type="submit"
                  className="h-14 w-full gap-2 rounded-xl text-base shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/30"
                  size="lg"
                >
                  Continuar para os planos <ArrowRight className="h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Index;
