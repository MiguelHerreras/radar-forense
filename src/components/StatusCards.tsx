import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Clock, AlertTriangle, CheckCircle, Settings2 } from "lucide-react";

interface StatusCardsProps {
  totalMonitored: number;
  lastCheck: string;
  pendingAlerts: number;
  activeCount: number;
  modoCadastro?: string;
}

const modoLabels: Record<string, string> = {
  mock: "Mock",
  notificar: "Notificar",
  rest: "REST Direta",
};

const StatusCards = ({ totalMonitored, lastCheck, pendingAlerts, activeCount, modoCadastro = "mock" }: StatusCardsProps) => {
  const cards = [
    {
      title: "CNPJs Monitorados",
      value: totalMonitored,
      icon: Building2,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Última Consulta",
      value: lastCheck,
      icon: Clock,
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      title: "Alertas Pendentes",
      value: pendingAlerts,
      icon: AlertTriangle,
      color: "text-destructive",
      bg: "bg-destructive/10",
    },
    {
      title: "Ativos",
      value: activeCount,
      icon: CheckCircle,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Modo Cadastro DJE",
      value: modoLabels[modoCadastro] || modoCadastro,
      icon: Settings2,
      color: "text-accent",
      bg: "bg-accent/10",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.bg}`}>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatusCards;
