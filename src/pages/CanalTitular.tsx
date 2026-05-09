import LegalPageLayout from "@/components/LegalPageLayout";

const CanalTitular = () => {
  return (
    <LegalPageLayout
      title="Canal do titular e LGPD"
      intro="Esta página reúne os dados de contato para assuntos de privacidade, proteção de dados pessoais e exercício de direitos dos titulares no contexto do Radar Forense."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">1. Identificação do responsável</h2>
        <ul className="space-y-2 text-muted-foreground">
          <li>Razão social: Miguel Gonzalez Sociedade Individual de Advocacia</li>
          <li>Nome fantasia: Radar Forense</li>
          <li>CNPJ: 46.632.520/0001-18</li>
          <li>Endereço profissional: Rua Nova Prata, 121, Vila Maria Alta, São Paulo/SP, CEP 02122-090</li>
          <li>E-mail institucional: radar@radarforensejuridico.com.br</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">2. Canal de contato</h2>
        <p className="leading-relaxed text-muted-foreground">
          Solicitações relacionadas à privacidade, à proteção de dados pessoais e ao exercício de direitos
          poderão ser encaminhadas por meio do seguinte canal:
        </p>
        <ul className="space-y-2 text-muted-foreground">
          <li>E-mail LGPD: radar@radarforensejuridico.com.br</li>
          <li>Responsável pelo atendimento: Miguel Herreras Gonzalez Espada</li>
          <li>Encarregado/DPO, se designado: Miguel Herreras Gonzalez Espada</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">3. Direitos do titular</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Confirmação da existência de tratamento.</li>
          <li>Acesso aos dados pessoais.</li>
          <li>Correção de dados incompletos, inexatos ou desatualizados.</li>
          <li>Anonimização, bloqueio ou eliminação, quando cabível.</li>
          <li>Informação sobre compartilhamento de dados.</li>
          <li>Revogação do consentimento, quando esta for a base legal aplicável.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">4. Procedimento de atendimento</h2>
        <p className="leading-relaxed text-muted-foreground">
          As solicitações poderão exigir confirmação de identidade e informações adicionais que permitam a
          correta localização do cadastro ou da operação relacionada ao pedido. As respostas observarão os
          prazos e limites previstos na legislação aplicável.
        </p>
      </section>
    </LegalPageLayout>
  );
};

export default CanalTitular;
