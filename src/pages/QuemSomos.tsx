import LegalPageLayout from "@/components/LegalPageLayout";

const QuemSomos = () => {
  return (
    <LegalPageLayout
      title="Quem somos"
      intro="O Radar Forense é a marca utilizada por Miguel Gonzalez Sociedade Individual de Advocacia para organizar monitoramento, leitura e acompanhamento de informações processuais com apoio tecnológico e revisão profissional."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">1. Apresentação</h2>
        <p className="leading-relaxed text-muted-foreground">
          O Radar Forense foi concebido para apoiar escritórios, empresas e clientes na organização do cenário
          judicial, reunindo consultas, alertas e relatórios em fluxo mais claro e estruturado.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          A proposta do serviço é aumentar previsibilidade, facilitar acompanhamento de fatos novos e reduzir
          ruídos operacionais, sem substituir análise jurídica individualizada nem decisão profissional
          fundamentada.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">2. Nossa atuação</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Cadastro de clientes e definição de parâmetros de monitoramento.</li>
          <li>Pesquisa e consolidação de informações processuais em fontes integradas.</li>
          <li>Emissão de relatório inicial e alertas sobre fatos novos ou movimentações relevantes.</li>
          <li>Apoio à organização da rotina jurídica com rastreabilidade e validação humana.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">3. Compromisso institucional</h2>
        <p className="leading-relaxed text-muted-foreground">
          O Radar Forense adota como diretrizes a boa-fé, a transparência, a proteção de dados pessoais, a
          segurança da informação e o respeito à legislação aplicável, inclusive à Lei Geral de Proteção de
          Dados Pessoais.
        </p>
      </section>

      <section className="space-y-3 rounded-2xl border border-dashed bg-muted/40 p-5">
        <h2 className="text-xl font-semibold">4. Identificação institucional</h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>Razão social: Miguel Gonzalez Sociedade Individual de Advocacia</li>
          <li>Nome fantasia: Herreras Gonzalez - Advocacia</li>
          <li>CNPJ: 46.632.520/0001-18</li>
          <li>Endereço profissional: Rua Nova Prata, 121, Vila Maria Alta, São Paulo/SP, CEP 02122-090</li>
          <li>E-mail institucional: radar@radarforensejuridico.com.br</li>
        </ul>
      </section>
    </LegalPageLayout>
  );
};

export default QuemSomos;
