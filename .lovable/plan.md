

# MonitorDJECNJ - Plano de Implementação

## Visão Geral

Aplicação para cadastro e monitoramento de publicações do Diário de Justiça Eletrônico (DJE) do CNJ, com interface em PT-BR, design minimalista e mobile-first.

**Nota importante**: A API do DJE CNJ (dje.cnj.jus.br) será simulada no frontend, pois não podemos fazer chamadas diretas a APIs externas do lado do cliente. O backend real (Supabase Edge Functions) será preparado para integração futura. Stripe e Supabase precisam ser habilitados antes da implementação do paywall e banco de dados.

---

## Estrutura de Páginas e Componentes

### 1. Tela de Cadastro (`/`)
- Input de CNPJ com máscara (XX.XXX.XXX/XXXX-XX) e validação
- Select de frequência (Diário, Semanal, Quinzenal, Mensal)
- Botão "Cadastrar Monitoramento"
- Feedback visual de sucesso/erro

### 2. Dashboard (`/dashboard`)
- Cards de status: total de CNPJs monitorados, última consulta, alertas pendentes
- Tabela de CNPJs cadastrados com status e ações
- Lista de alertas/intimações recentes
- Configurações de notificação (email/Slack - UI preparada)

### 3. Paywall (`/planos`)
- Plano anual R$49/empresa
- Integração Stripe (requer habilitação separada)

### 4. Autenticação (`/login`, `/cadastro`)
- Login/Signup com email e senha via Supabase Auth
- Rota protegida para o dashboard

---

## Arquivos a Criar/Modificar

| Arquivo | Descrição |
|---|---|
| `src/pages/Index.tsx` | Tela de cadastro de CNPJ |
| `src/pages/Dashboard.tsx` | Dashboard com status e alertas |
| `src/pages/Login.tsx` | Tela de login/cadastro |
| `src/pages/Planos.tsx` | Paywall com planos |
| `src/components/CnpjForm.tsx` | Formulário de cadastro CNPJ |
| `src/components/MonitoringTable.tsx` | Tabela de monitoramentos |
| `src/components/AlertsList.tsx` | Lista de alertas/intimações |
| `src/components/StatusCards.tsx` | Cards de resumo do dashboard |
| `src/components/Header.tsx` | Header com navegação |
| `src/lib/cnpj.ts` | Validação de CNPJ |
| `src/App.tsx` | Rotas atualizadas |
| `src/index.css` | Cores ajustadas (azul institucional) |

---

## Detalhes Técnicos

### Validação de CNPJ
- Algoritmo completo com dígitos verificadores
- Máscara de input automática
- Rejeição de CNPJs inválidos conhecidos (todos dígitos iguais)

### Design
- Paleta azul institucional (primary ajustado)
- Mobile-first com breakpoints responsivos
- Componentes shadcn/ui existentes (Card, Table, Select, Input, Button, Badge, Tabs)

### Dados Mock (fase inicial)
- CNPJs cadastrados e alertas armazenados em estado local (React state)
- Dados simulados de intimações para demonstração
- Preparado para migração para Supabase

### Próximos Passos (requerem habilitação separada)
- **Supabase**: Tabelas de usuários, monitoramentos, alertas, histórico + Auth
- **Stripe**: Checkout para licenças anuais
- **Edge Functions**: Integração real com API DJE CNJ, cron jobs, notificações

---

## Ordem de Implementação

1. Utilitário de validação de CNPJ + cores do tema
2. Header e layout base
3. Tela de cadastro (formulário CNPJ)
4. Dashboard com dados mock (cards, tabela, alertas)
5. Tela de login (UI preparada para Supabase Auth)
6. Tela de planos (UI preparada para Stripe)
7. Rotas e navegação

