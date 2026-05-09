import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, Search, ChevronDown } from "lucide-react";
import { maskCNPJ, validateCNPJ } from "@/lib/cnpj";
import { buscarProcessosPorCNPJ, buscarMovimentacoes, type EscavadorProcesso, type EscavadorMovimentacao } from "@/lib/escavador";
import { toast } from "@/hooks/use-toast";

const ProcessosEscavador = () => {
  const [cnpj, setCnpj] = useState("");
  const [loading, setLoading] = useState(false);
  const [processos, setProcessos] = useState<EscavadorProcesso[]>([]);
  const [envolvido, setEnvolvido] = useState<{ nome: string; quantidade_processos: number } | null>(null);
  const [expandedProcesso, setExpandedProcesso] = useState<string | null>(null);
  const [movimentacoes, setMovimentacoes] = useState<Record<string, EscavadorMovimentacao[]>>({});
  const [loadingMov, setLoadingMov] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    const cleaned = cnpj.replace(/\D/g, "");
    if (cleaned.length !== 14 || !validateCNPJ(cleaned)) {
      toast({ title: "CNPJ inválido", variant: "destructive" });
      return;
    }

    setLoading(true);
    setProcessos([]);
    setEnvolvido(null);
    setSearched(true);
    try {
      const result = await buscarProcessosPorCNPJ(cleaned);
      setProcessos(result.items || []);
      setEnvolvido(result.envolvido_encontrado || null);
    } catch (err: any) {
      toast({ title: "Erro ao buscar processos", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const toggleMovimentacoes = async (numeroCnj: string) => {
    if (expandedProcesso === numeroCnj) {
      setExpandedProcesso(null);
      return;
    }
    setExpandedProcesso(numeroCnj);
    if (movimentacoes[numeroCnj]) return;

    setLoadingMov(numeroCnj);
    try {
      const result = await buscarMovimentacoes(numeroCnj, undefined, 50);
      setMovimentacoes((prev) => ({ ...prev, [numeroCnj]: result.items || [] }));
    } catch (err: any) {
      toast({ title: "Erro ao buscar movimentações", description: err.message, variant: "destructive" });
    } finally {
      setLoadingMov(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Consultar Processos — Escavador</CardTitle>
        <CardDescription>
          Busque processos judiciais por CNPJ usando a API do Escavador.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="00.000.000/0000-00"
            value={cnpj}
            onChange={(e) => setCnpj(maskCNPJ(e.target.value))}
            maxLength={18}
            className="max-w-xs"
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <Button onClick={handleSearch} disabled={loading} className="gap-2">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            Buscar
          </Button>
        </div>

        {envolvido && (
          <div className="text-sm text-muted-foreground">
            <strong>{envolvido.nome}</strong> — {envolvido.quantidade_processos} processo(s) encontrado(s)
          </div>
        )}

        {searched && !loading && processos.length === 0 && (
          <p className="text-sm text-muted-foreground">Nenhum processo encontrado para este CNPJ.</p>
        )}

        {processos.length > 0 && (
          <div className="rounded-lg border overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nº CNJ</TableHead>
                  <TableHead className="hidden sm:table-cell">Polo Ativo</TableHead>
                  <TableHead className="hidden sm:table-cell">Polo Passivo</TableHead>
                  <TableHead className="hidden md:table-cell">Início</TableHead>
                  <TableHead className="hidden md:table-cell">Última Mov.</TableHead>
                  <TableHead className="text-center">Mov.</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {processos.map((p) => (
                  <>
                    <TableRow key={p.numero_cnj} className="cursor-pointer hover:bg-muted/50" onClick={() => toggleMovimentacoes(p.numero_cnj)}>
                      <TableCell className="font-mono text-xs">{p.numero_cnj}</TableCell>
                      <TableCell className="hidden sm:table-cell text-sm truncate max-w-[150px]">{p.titulo_polo_ativo || "—"}</TableCell>
                      <TableCell className="hidden sm:table-cell text-sm truncate max-w-[150px]">{p.titulo_polo_passivo || "—"}</TableCell>
                      <TableCell className="hidden md:table-cell text-sm">{p.data_inicio || "—"}</TableCell>
                      <TableCell className="hidden md:table-cell text-sm">{p.data_ultima_movimentacao || "—"}</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="secondary">{p.quantidade_movimentacoes}</Badge>
                      </TableCell>
                      <TableCell>
                        <ChevronDown className={`h-4 w-4 transition-transform ${expandedProcesso === p.numero_cnj ? "rotate-180" : ""}`} />
                      </TableCell>
                    </TableRow>
                    {expandedProcesso === p.numero_cnj && (
                      <TableRow key={`${p.numero_cnj}-mov`}>
                        <TableCell colSpan={7} className="bg-muted/30 p-4">
                          {loadingMov === p.numero_cnj ? (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Loader2 className="h-4 w-4 animate-spin" /> Carregando movimentações…
                            </div>
                          ) : movimentacoes[p.numero_cnj]?.length ? (
                            <div className="space-y-2 max-h-64 overflow-y-auto">
                              {movimentacoes[p.numero_cnj].map((m) => (
                                <div key={m.id} className="flex gap-3 text-sm border-b pb-2 last:border-0">
                                  <span className="text-muted-foreground whitespace-nowrap">{m.data}</span>
                                  <Badge variant="outline" className="text-xs shrink-0">{m.tipo}</Badge>
                                  <span className="flex-1">{m.conteudo}</span>
                                  <span className="text-xs text-muted-foreground shrink-0">{m.fonte?.sigla} {m.fonte?.grau_formatado}</span>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-sm text-muted-foreground">Sem movimentações disponíveis.</p>
                          )}
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProcessosEscavador;
