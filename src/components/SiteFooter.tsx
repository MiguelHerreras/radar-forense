import { Link } from "react-router-dom";

const SiteFooter = () => {
  return (
    <footer className="border-t bg-muted/30 px-4 py-10 text-sm text-muted-foreground">
      <div className="container mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xl space-y-2">
          <div className="text-base font-semibold text-foreground">Radar Forense</div>
          <p>
            Plataforma voltada a monitoramento, análise e estratégia judicial, com foco em organização de
            informações processuais e apoio à rotina jurídica.
          </p>
          <p>
            Domínio institucional: <span className="font-medium text-foreground">radarforensejuridico.com.br</span>
          </p>
        </div>

        <div className="grid gap-2">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/70">
            Institucional
          </div>
          <Link to="/quem-somos" className="transition-colors hover:text-primary">
            Quem somos
          </Link>
          <Link to="/politica-de-privacidade" className="transition-colors hover:text-primary">
            Política de privacidade
          </Link>
          <Link to="/condicoes-de-uso" className="transition-colors hover:text-primary">
            Condições de uso
          </Link>
          <Link to="/canal-do-titular" className="transition-colors hover:text-primary">
            Canal do titular e LGPD
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
