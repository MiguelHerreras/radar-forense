import LegalPageLayout from "@/components/LegalPageLayout";

const CondicoesUso = () => {
  return (
    <LegalPageLayout
      title="Condições de uso"
      intro="Estas condições disciplinam o uso do site e das funcionalidades disponibilizadas pelo Radar Forense, observada a legislação brasileira aplicável."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">1. Aceitação</h2>
        <p className="leading-relaxed text-muted-foreground">
          Ao acessar ou utilizar o site, o usuário declara ter lido e compreendido estas condições de uso,
          comprometendo-se a observá-las, bem como a legislação aplicável.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">2. Objeto do serviço</h2>
        <p className="leading-relaxed text-muted-foreground">
          O Radar Forense disponibiliza funcionalidades de cadastro, monitoramento, organização de informações
          processuais, geração de alertas e emissão de relatórios, como instrumento de apoio à rotina do
          usuário.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">3. Natureza das informações</h2>
        <p className="leading-relaxed text-muted-foreground">
          Os conteúdos e relatórios fornecidos pela plataforma têm caráter informativo e operacional. Eles não
          substituem análise jurídica individualizada, parecer profissional, revisão humana nem orientação
          técnica específica para o caso concreto.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">4. Responsabilidades do usuário</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Fornecer dados verdadeiros, atualizados e suficientes para a prestação do serviço.</li>
          <li>Utilizar a plataforma de forma lícita, ética e compatível com sua finalidade.</li>
          <li>Garantir que possui legitimidade para inserir dados de terceiros, quando aplicável.</li>
          <li>Revisar informações sensíveis antes de compartilhar relatórios com terceiros.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">5. Planos, cobrança e suporte</h2>
        <p className="leading-relaxed text-muted-foreground">
          A descrição de planos, periodicidades, condições comerciais, escopo do monitoramento e eventuais
          limites operacionais deverá ser apresentada de forma clara nas páginas comerciais e nos documentos de
          contratação aplicáveis.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">6. Propriedade intelectual</h2>
        <p className="leading-relaxed text-muted-foreground">
          Salvo disposição em contrário, a identidade visual, textos, fluxos, software, marcas, interfaces e
          demais elementos do site pertencem ao Radar Forense ou a seus respectivos titulares, sendo vedado o
          uso não autorizado.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">7. Suspensão e encerramento</h2>
        <p className="leading-relaxed text-muted-foreground">
          O acesso poderá ser suspenso ou encerrado em caso de violação destas condições, uso indevido da
          plataforma, indícios de fraude, risco à segurança ou descumprimento de obrigações contratuais.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">8. Limitação de responsabilidade</h2>
        <p className="leading-relaxed text-muted-foreground">
          O Radar Forense não garante indisponibilidade contínua de integrações externas e não responde por
          falhas de terceiros, inconsistências em dados de origem, decisões tomadas sem validação humana ou uso
          indevido das informações pelo usuário.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">9. Legislação aplicável e foro</h2>
        <p className="leading-relaxed text-muted-foreground">
          Estas condições são regidas pela legislação brasileira. Fica eleito o foro da Comarca de São
          Paulo/SP, sem prejuízo de eventual competência legal específica, para dirimir controvérsias
          relacionadas a estas condições de uso.
        </p>
      </section>
    </LegalPageLayout>
  );
};

export default CondicoesUso;
