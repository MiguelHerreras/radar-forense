import { useState, useEffect } from "react";
import Header from "@/components/Header";
import StatusCards from "@/components/StatusCards";
import MonitoringTable, { type MonitoringEntry } from "@/components/MonitoringTable";
import AlertsList, { type Alert } from "@/components/AlertsList";
import ProcessosDataJud from "@/components/ProcessosDataJud";
import ProcessosEscavador from "@/components/ProcessosEscavador";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Mail, MessageSquare, Settings2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import {
  clearOperationalLogs,
  readOperationalLogs,
  type OperationalLog,
} from "@/lib/operationalLogs";

const Admin = () => {
  const [entries, setEntries] = useState<MonitoringEntry[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [logs, setLogs] = useState<OperationalLog[]>([]);
  const [email, setEmail] = useState("");
  const [slackWebhook, setSlackWebhook] = useState("");
  const [modoCadastro, setModoCadastro] = useState(() => localStorage.getItem("monitorDJE_modo") || "mock");

  useEffect(() => {
    const stored = localStorage.getItem("monitorDJE_entries");
    if (stored) {
      setEntries(JSON.parse(stored));
    }

    setLogs(readOperationalLogs());
  }, []);

  const handleRemove = (id: string) => {
    const updated = entries.filter((entry) => entry.id !== id);
    setEntries(updated);
    localStorage.setItem("monitorDJE_entries", JSON.stringify(updated));
    toast({ title: "Monitoramento removido." });
  };

  const handleMarkRead = (id: string) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, read: true } : alert)));
  };

  const handleSaveNotifications = () => {
    localStorage.setItem("monitorDJE_modo", modoCadastro);
    toast({
      title: "Configurações salvas",
      description: `Modo de cadastro: ${
        modoCadastro === "mock"
          ? "Mock (simulado)"
          : modoCadastro === "notificar"
            ? "Notificar escritório"
            : "REST direta"
      }`,
    });
  };

  const handleClearLogs = () => {
    clearOperationalLogs();
    setLogs([]);
    toast({ title: "Diagnóstico limpo." });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container flex-1 space-y-6 py-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Painel administrativo</h1>
          <p className="text-sm text-muted-foreground">Gerencie monitoramentos, consultas e notificações internas.</p>
        </div>

        <StatusCards
          totalMonitored={entries.length}
          lastCheck={entries.length > 0 ? entries[entries.length - 1].lastCheck : "—"}
          pendingAlerts={alerts.filter((alert) => !alert.read).length}
          activeCount={entries.filter((entry) => entry.status === "ativo").length}
          modoCadastro={modoCadastro}
        />

        <Tabs defaultValue="monitoramentos" className="space-y-4">
          <TabsList>
            <TabsTrigger value="monitoramentos">Monitoramentos</TabsTrigger>
            <TabsTrigger value="processos">Processos (nº CNJ)</TabsTrigger>
            <TabsTrigger value="escavador">Processos (CNPJ)</TabsTrigger>
            <TabsTrigger value="alertas">Alertas</TabsTrigger>
            <TabsTrigger value="diagnostico">Diagnóstico</TabsTrigger>
            <TabsTrigger value="config">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="monitoramentos">
            <MonitoringTable entries={entries} onRemove={handleRemove} />
          </TabsContent>

          <TabsContent value="processos">
            <ProcessosDataJud />
          </TabsContent>

          <TabsContent value="escavador">
            <ProcessosEscavador />
          </TabsContent>

          <TabsContent value="alertas">
            <AlertsList alerts={alerts} onMarkRead={handleMarkRead} />
          </TabsContent>

          <TabsContent value="diagnostico">
            <Card>
              <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div>
                  <CardTitle className="text-lg">Diagnóstico operacional</CardTitle>
                  <CardDescription>
                    Mensagens técnicas internas para acompanhamento das integrações e falhas de consulta.
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={handleClearLogs}>
                  Limpar histórico
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {logs.length === 0 ? (
                  <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
                    Nenhum evento operacional registrado neste navegador.
                  </div>
                ) : (
                  logs.map((log) => (
                    <div key={log.id} className="rounded-xl border p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 font-semibold">
                            <AlertTriangle className="h-4 w-4 text-amber-500" />
                            {log.title}
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">
                            {new Date(log.createdAt).toLocaleString("pt-BR")} | origem: {log.source}
                          </div>
                        </div>
                        <div className="rounded-full border px-3 py-1 text-xs uppercase tracking-wide text-muted-foreground">
                          {log.severity}
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">{log.message}</p>
                      {log.context && (
                        <div className="mt-3 rounded-lg bg-muted p-3 text-xs text-muted-foreground">
                          {Object.entries(log.context).map(([key, value]) => (
                            <div key={key}>
                              <strong>{key}:</strong> {value}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="config">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Configurações do sistema</CardTitle>
                <CardDescription>
                  Configure notificações e a forma de cadastro do acompanhamento.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium">
                    <Mail className="h-4 w-4" /> E-mail de notificação
                  </label>
                  <Input
                    type="email"
                    placeholder="admin@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium">
                    <MessageSquare className="h-4 w-4" /> Webhook do Slack
                  </label>
                  <Input
                    placeholder="https://hooks.slack.com/services/..."
                    value={slackWebhook}
                    onChange={(e) => setSlackWebhook(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium">
                    <Settings2 className="h-4 w-4" /> Modo de cadastro
                  </label>
                  <Select value={modoCadastro} onValueChange={setModoCadastro}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mock">Mock — simula cadastro</SelectItem>
                      <SelectItem value="notificar">Notificar escritório</SelectItem>
                      <SelectItem value="rest">REST direta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={handleSaveNotifications} className="w-full sm:w-auto">
                  Salvar configurações
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Admin;
