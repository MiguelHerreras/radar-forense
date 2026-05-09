import { ReactNode } from "react";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";

type LegalPageLayoutProps = {
  title: string;
  intro: string;
  updatedAt?: string;
  children: ReactNode;
};

const LegalPageLayout = ({
  title,
  intro,
  updatedAt = "9 de maio de 2026",
  children,
}: LegalPageLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="px-4 py-12">
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="space-y-4">
            <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Documento institucional
            </span>
            <div className="space-y-3">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
              <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">{intro}</p>
              <p className="text-sm text-muted-foreground">Atualizado em {updatedAt}.</p>
            </div>
          </div>

          <article className="space-y-8 rounded-3xl border bg-card p-6 shadow-sm sm:p-10">{children}</article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default LegalPageLayout;
