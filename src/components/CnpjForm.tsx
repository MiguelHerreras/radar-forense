import { useState, useEffect, useRef, useCallback } from "react";
import { validateCNPJ, maskCNPJ } from "@/lib/cnpj";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { Shield, Plus, Loader2 } from "lucide-react";

interface CnpjFormProps {
  onSubmit: (cnpj: string, frequency: string, companyName: string) => void;
}

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function fetchWithRetry(url: string, retries = 3, delayMs = 500): Promise<Response> {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return res;
    } catch {
      // ignore, will retry
    }
    if (i < retries - 1) await delay(delayMs);
  }
  throw new Error("Falha após tentativas");
}

async function lookupCNPJ(cleaned: string): Promise<string> {
  // Primary: BrasilAPI (has CORS)
  try {
    const res = await fetchWithRetry(`https://brasilapi.com.br/api/cnpj/v1/${cleaned}`, 3, 500);
    const data = await res.json();
    if (data.razao_social || data.nome_fantasia) {
      return data.razao_social || data.nome_fantasia;
    }
  } catch {
    // fallback
  }

  // Fallback: publica.cnpj.ws (has CORS)
  try {
    const res = await fetchWithRetry(`https://publica.cnpj.ws/cnpj/${cleaned}`, 2, 500);
    const data = await res.json();
    if (data.razao_social || data.estabelecimento?.nome_fantasia) {
      return data.razao_social || data.estabelecimento.nome_fantasia;
    }
  } catch {
    // fallback exhausted
  }

  throw new Error("CNPJ inválido ou sem dados. Tente outro.");
}

const CnpjForm = ({ onSubmit }: CnpjFormProps) => {
  const [cnpj, setCnpj] = useState("");
  const [frequency, setFrequency] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [fetchError, setFetchError] = useState("");
  const [loadingName, setLoadingName] = useState(false);
  const [error, setError] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const handleCnpjChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const masked = maskCNPJ(e.target.value);
    setCnpj(masked);
    setCompanyName("");
    setFetchError("");
    if (error) setError("");
  };

  const triggerLookup = useCallback((cleaned: string) => {
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoadingName(true);
    setFetchError("");
    setCompanyName("");

    lookupCNPJ(cleaned)
      .then((name) => {
        if (!controller.signal.aborted) {
          setCompanyName(name);
          setFetchError("");
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setCompanyName("");
          setFetchError(err.message || "CNPJ inválido ou sem dados. Tente outro.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingName(false);
      });
  }, []);

  // Debounce 1s after valid CNPJ typed
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    const cleaned = cnpj.replace(/\D/g, "");
    if (cleaned.length === 14 && validateCNPJ(cleaned)) {
      debounceRef.current = setTimeout(() => triggerLookup(cleaned), 1000);
    }

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [cnpj, triggerLookup]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = cnpj.replace(/\D/g, "");

    if (!cleaned) {
      setError("Informe o CNPJ.");
      return;
    }
    if (!validateCNPJ(cleaned)) {
      setError("CNPJ inválido. Verifique os dígitos.");
      return;
    }
    if (!frequency) {
      toast({ title: "Selecione a frequência", variant: "destructive" });
      return;
    }

    onSubmit(cleaned, frequency, companyName);
    setCnpj("");
    setFrequency("");
    setCompanyName("");
    setFetchError("");
    toast({ title: "Monitoramento cadastrado!", description: `CNPJ ${cnpj} será consultado ${frequency.toLowerCase()}.` });
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-xl">Cadastrar Monitoramento</CardTitle>
        <CardDescription>
          Informe o CNPJ e a frequência de consulta ao DJE do CNJ.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="cnpj" className="text-sm font-medium">
              CNPJ
            </label>
            <Input
              id="cnpj"
              placeholder="00.000.000/0000-00"
              value={cnpj}
              onChange={handleCnpjChange}
              maxLength={18}
              className={error ? "border-destructive" : ""}
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
            {loadingName && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground py-1">
                <Loader2 className="h-4 w-4 animate-spin" />
                Buscando empresa…
              </div>
            )}
            {companyName && !loadingName && (
              <Input
                readOnly
                value={`Razão Social: ${companyName}`}
                className="border-green-500 text-green-700 bg-green-50 whitespace-nowrap overflow-hidden text-ellipsis w-full cursor-default"
                style={{ fontSize: 14 }}
              />
            )}
            {fetchError && !loadingName && (
              <Input
                readOnly
                value={fetchError}
                className="border-destructive text-destructive bg-destructive/5 whitespace-nowrap overflow-hidden text-ellipsis w-full cursor-default"
                style={{ fontSize: 14 }}
              />
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Frequência</label>
            <Select value={frequency} onValueChange={setFrequency}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione a frequência" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Diário">Diário</SelectItem>
                <SelectItem value="Semanal">Semanal</SelectItem>
                <SelectItem value="Decêndio">Decêndio (a cada 10 dias)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" className="w-full gap-2">
            <Plus className="h-4 w-4" />
            Cadastrar Monitoramento
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default CnpjForm;
