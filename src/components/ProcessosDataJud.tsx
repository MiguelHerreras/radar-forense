import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, Search, ChevronDown, Scale } from "lucide-react";
import { buscarProcessosDataJud, type DataJudProcesso } from "@/lib/datajud";
import { toast } from "@/hooks/use-toast";

const ProcessosDataJud = () => {
  const [numero, setNumero] = useState("");
  const [loading, setLoading] = useState(false);
  const [processos, setProcessos] = useState<DataJudProcesso[]>([]);
  const [expandedProcesso, setExpandedProcesso] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    const cleaned = numero.replace(/[^0-9]/g, "");
    if (cleaned.length < 10) {
      toast({ title: "Informe um número de processo válido", variant: "destructive" });
      return;
    }
    setLoading(true);
    setProcessos([]);
    setSearched(true);
    try {
      const result = await buscarProcessosDataJud(cleaned);
      setProcessos(result.processos || []);
      if (result.processos.length > 0) {
        toast({ title: `${result.processos.length} processo(s) encontrado(s)` });
      }
    } catch (err: any) {
      toast({ title: "Erro ao buscar", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (d: string) => {
    if (!d) return "—";
    try { return new Date(d).toLocaleDateString("pt-BR"); } catch { return d; }
  };

  const formatCNJ = (num: string) => {
    if (!num || num.length !== 20) return num;
    return `${num.slice(0, 7)}-${num.slice(7, 9)}.${num.slice(9, 13)}.${num.slice(13, 14)}.${num.slice(14, 16)}.${num.slice(16)}`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Scale className="h-5 w-5 text-primary" />
          Consultar Processos — DataJud (CNJ)
        </CardTitle>
        <CardDescription>
          🆓 API pública gratuita do CNJ. Busque processos por número em todos os tribunais brasileiros.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Nº do processo (ex: 0001234-56.2023.8.26.0100)"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            className="max-w-md"
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <Button onClick={handleSearch} disabled={loading} className="gap-2">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            {loading ? "Buscando..." : "Buscar"}
          </Button>
        </div>

        {loading && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Consultando tribunais… isso pode levar alguns segundos.
          </div>
        )}

        {searched && !loading && processos.length === 0 && (
          <p className="text-sm text-muted-foreground">Nenhum processo encontrado com esse número.</p>
        )}

        {processos.length > 0 && (
          <div className="rounded-lg border overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nº Processo</TableHead>
                  <TableHead>Tribunal</TableHead>
                  <TableHead className="hidden sm:table-cell">Classe</TableHead>
                  <TableHead className="hidden md:table-cell">Assunto</TableHead>
                  <TableHead className="hidden md:table-cell">Ajuizamento</TableHead>
                  <TableHead className="hidden lg:table-cell">Órgão Julgador</TableHead>
                  <TableHead className="text-center">Mov.</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {processos.map((p, idx) => {
                  const key = `${p.numeroProcesso}-${idx}`;
                  return (
                    <>
                      <TableRow key={key} className="cursor-pointer hover:bg-muted/50" onClick={() => setExpandedProcesso(expandedProcesso === key ? null : key)}>
                        <TableCell className="font-mono text-xs">{formatCNJ(p.numeroProcesso)}</TableCell>
                        <TableCell><Badge variant="outline" className="text-xs">{p._tribunal_nome}</Badge></TableCell>
                        <TableCell className="hidden sm:table-cell text-sm">{p.classe?.nome || "—"}</TableCell>
                        <TableCell className="hidden md:table-cell text-sm truncate max-w-[180px]">{p.assuntos?.map(a => a.nome).join(", ") || "—"}</TableCell>
                        <TableCell className="hidden md:table-cell text-sm">{formatDate(p.dataAjuizamento)}</TableCell>
                        <TableCell className="hidden lg:table-cell text-sm truncate max-w-[150px]">{p.orgaoJulgador?.nome || "—"}</TableCell>
                        <TableCell className="text-center"><Badge variant="secondary">{p.movimentos?.length || 0}</Badge></TableCell>
                        <TableCell><ChevronDown className={`h-4 w-4 transition-transform ${expandedProcesso === key ? "rotate-180" : ""}`} /></TableCell>
                      </TableRow>
                      {expandedProcesso === key && (
                        <TableRow key={`${key}-mov`}>
                          <TableCell colSpan={8} className="bg-muted/30 p-4">
                            {p.movimentos?.length ? (
                              <div className="space-y-2 max-h-64 overflow-y-auto">
                                <p className="text-xs font-semibold text-muted-foreground mb-2">Últimas movimentações ({p.movimentos.length})</p>
                                {p.movimentos.sort((a, b) => new Date(b.dataHora).getTime() - new Date(a.dataHora).getTime()).slice(0, 30).map((m, i) => (
                                  <div key={i} className="flex gap-3 text-sm border-b pb-2 last:border-0">
                                    <span className="text-muted-foreground whitespace-nowrap text-xs">{formatDate(m.dataHora)}</span>
                                    <span className="flex-1">{m.nome}</span>
                                  </div>
                                ))}
                              </div>
                            ) : <p className="text-sm text-muted-foreground">Sem movimentações.</p>}
                          </TableCell>
                        </TableRow>
                      )}
                    </>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProcessosDataJud;
