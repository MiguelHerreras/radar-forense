import LegalPageLayout from "@/components/LegalPageLayout";

const PoliticaPrivacidade = () => {
  return (
    <LegalPageLayout
      title="Política de privacidade"
      intro="Esta política descreve, em linhas gerais, como o Radar Forense poderá coletar, utilizar, armazenar e compartilhar dados pessoais no contexto da operação conduzida por Miguel Gonzalez Sociedade Individual de Advocacia."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">1. Controlador dos dados</h2>
        <p className="leading-relaxed text-muted-foreground">
          O controlador responsável pelo tratamento de dados pessoais realizado no contexto deste site e dos
          fluxos associados ao Radar Forense é Miguel Gonzalez Sociedade Individual de Advocacia, inscrita no
          CNPJ sob o nº 46.632.520/0001-18.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">2. Dados que podem ser tratados</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Dados de cadastro, como nome, e-mail, telefone e identificadores profissionais.</li>
          <li>Dados informados para monitoramento, como CPF, CNPJ e dados relacionados a processos.</li>
          <li>Dados de navegação, registros de acesso e informações técnicas necessárias ao funcionamento do site.</li>
          <li>Informações ligadas à contratação, suporte, cobrança e atendimento.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">3. Finalidades do tratamento</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Viabilizar cadastro, autenticação e uso das funcionalidades disponibilizadas.</li>
          <li>Executar pesquisas processuais e consolidar relatórios solicitados pelo usuário.</li>
          <li>Enviar comunicações operacionais, alertas, avisos de suporte e informações sobre a conta.</li>
          <li>Cumprir obrigações legais ou regulatórias e exercer direitos em processos administrativos ou judiciais.</li>
          <li>Promover segurança, prevenção a fraudes e melhoria contínua do serviço.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">4. Bases legais</h2>
        <p className="leading-relaxed text-muted-foreground">
          O tratamento poderá se apoiar, conforme o caso concreto, em bases legais como execução de contrato
          ou de procedimentos preliminares relacionados a contrato, cumprimento de obrigação legal ou
          regulatória, exercício regular de direitos, legítimo interesse e, quando aplicável, consentimento.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">5. Compartilhamento de dados</h2>
        <p className="leading-relaxed text-muted-foreground">
          Os dados poderão ser compartilhados com fornecedores de tecnologia, hospedagem, autenticação,
          comunicação, meios de pagamento, suporte técnico e integrações necessárias à prestação do serviço,
          bem como com autoridades públicas quando houver fundamento legal.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">6. Retenção e segurança</h2>
        <p className="leading-relaxed text-muted-foreground">
          Os dados serão mantidos pelo tempo necessário ao atendimento das finalidades informadas, ao
          cumprimento de obrigações legais e à defesa de direitos. Medidas técnicas e administrativas
          razoáveis serão adotadas para mitigar riscos de acesso não autorizado, perda, alteração ou
          destruição indevida.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">7. Direitos do titular</h2>
        <p className="leading-relaxed text-muted-foreground">
          O titular poderá solicitar, observadas as hipóteses legais, confirmação da existência de tratamento,
          acesso, correção, anonimização, bloqueio, eliminação, portabilidade, informação sobre
          compartilhamentos e revisão de decisões unicamente automatizadas, quando aplicável.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">8. Canal de atendimento</h2>
        <p className="leading-relaxed text-muted-foreground">
          Solicitações relacionadas a dados pessoais poderão ser encaminhadas ao canal indicado na página
          <strong> Canal do titular e LGPD</strong>, onde constam os dados institucionais e o responsável pelo
          atendimento.
        </p>
      </section>

      <section className="space-y-3 rounded-2xl border border-dashed bg-muted/40 p-5">
        <h2 className="text-xl font-semibold">9. Dados de contato</h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>Controlador: Miguel Gonzalez Sociedade Individual de Advocacia.</li>
          <li>E-mail institucional: radar@radarforensejuridico.com.br.</li>
          <li>E-mail LGPD: radar@radarforensejuridico.com.br.</li>
          <li>Endereço profissional: Rua Nova Prata, 121, Vila Maria Alta, São Paulo/SP, CEP 02122-090.</li>
        </ul>
      </section>
    </LegalPageLayout>
  );
};

export default PoliticaPrivacidade;
