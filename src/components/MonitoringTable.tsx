import { formatCNPJ } from "@/lib/cnpj";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export interface MonitoringEntry {
  id: string;
  cnpj: string;
  companyName?: string;
  frequency: string;
  status: "ativo" | "pausado" | "erro";
  lastCheck: string;
  alerts: number;
}

interface MonitoringTableProps {
  entries: MonitoringEntry[];
  onRemove: (id: string) => void;
}

const statusVariant: Record<string, "default" | "secondary" | "destructive"> = {
  ativo: "default",
  pausado: "secondary",
  erro: "destructive",
};

const MonitoringTable = ({ entries, onRemove }: MonitoringTableProps) => {
  if (entries.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
        Nenhum CNPJ cadastrado. Cadastre um monitoramento para começar.
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>CNPJ</TableHead>
            <TableHead className="hidden sm:table-cell">Empresa</TableHead>
            <TableHead className="hidden sm:table-cell">Frequência</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="hidden md:table-cell">Última Consulta</TableHead>
            <TableHead className="text-center">Alertas</TableHead>
            <TableHead className="w-10"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {entries.map((entry) => (
            <TableRow key={entry.id}>
              <TableCell className="font-mono text-sm">{formatCNPJ(entry.cnpj)}</TableCell>
              <TableCell className="hidden sm:table-cell text-sm">{entry.companyName || "—"}</TableCell>
              <TableCell className="hidden sm:table-cell">{entry.frequency}</TableCell>
              <TableCell>
                <Badge variant={statusVariant[entry.status]}>{entry.status}</Badge>
              </TableCell>
              <TableCell className="hidden md:table-cell text-muted-foreground text-sm">
                {entry.lastCheck}
              </TableCell>
              <TableCell className="text-center">
                {entry.alerts > 0 ? (
                  <Badge variant="destructive">{entry.alerts}</Badge>
                ) : (
                  <span className="text-muted-foreground">0</span>
                )}
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" onClick={() => onRemove(entry.id)}>
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default MonitoringTable;
