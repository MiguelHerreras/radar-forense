import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, FileText } from "lucide-react";

export interface Alert {
  id: string;
  cnpj: string;
  type: "intimação" | "publicação" | "citação";
  description: string;
  date: string;
  read: boolean;
}

interface AlertsListProps {
  alerts: Alert[];
  onMarkRead: (id: string) => void;
}

const typeIcon = {
  intimação: Bell,
  publicação: FileText,
  citação: Bell,
};

const AlertsList = ({ alerts, onMarkRead }: AlertsListProps) => {
  if (alerts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Alertas Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">Nenhum alerta no momento.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Alertas Recentes</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((alert) => {
          const Icon = typeIcon[alert.type] || Bell;
          return (
            <button
              key={alert.id}
              onClick={() => onMarkRead(alert.id)}
              className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-muted/50 ${
                !alert.read ? "border-primary/30 bg-primary/5" : ""
              }`}
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {alert.type}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{alert.date}</span>
                </div>
                <p className="text-sm">{alert.description}</p>
                <p className="font-mono text-xs text-muted-foreground">CNPJ: {alert.cnpj}</p>
              </div>
              {!alert.read && (
                <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default AlertsList;
