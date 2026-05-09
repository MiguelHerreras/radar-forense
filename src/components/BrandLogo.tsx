import { cn } from "@/lib/utils";

type BrandLogoProps = {
  compact?: boolean;
  className?: string;
};

const BrandLogo = ({ compact = false, className }: BrandLogoProps) => {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "relative overflow-hidden rounded-[1.35rem] border border-primary/20 bg-gradient-to-br from-emerald-300 via-teal-400 to-emerald-600 shadow-[0_16px_40px_rgba(16,185,129,0.22)]",
          compact ? "h-11 w-11" : "h-16 w-16",
        )}
      >
        <svg
          viewBox="0 0 64 64"
          className="h-full w-full"
          role="img"
          aria-label="Radar Forense"
        >
          <defs>
            <linearGradient id="radar-shield" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ECFDF5" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#D1FAE5" stopOpacity="0.65" />
            </linearGradient>
          </defs>

          <circle cx="32" cy="32" r="22" fill="none" stroke="rgba(236,253,245,0.32)" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="14" fill="none" stroke="rgba(236,253,245,0.38)" strokeWidth="1.5" />
          <path
            d="M32 10V32L48.5 20.5"
            fill="none"
            stroke="rgba(236,253,245,0.85)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15 32H49" fill="none" stroke="rgba(236,253,245,0.28)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M32 15V49" fill="none" stroke="rgba(236,253,245,0.28)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="32" cy="32" r="3.4" fill="#ECFDF5" />
          <path
            d="M32 19.5 42.5 23.5V31.5c0 6.5-4.1 12-10.5 14.8-6.4-2.8-10.5-8.3-10.5-14.8v-8z"
            fill="url(#radar-shield)"
            stroke="rgba(5,46,22,0.32)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.38),transparent_44%)]" />
      </div>

      <div className="space-y-0.5">
        <div
          className={cn(
            "font-black tracking-tight text-foreground",
            compact ? "text-lg leading-none" : "text-3xl leading-none",
          )}
        >
          Radar <span className="text-primary">Forense</span>
        </div>
        {!compact && (
          <p className="max-w-xs text-sm font-medium leading-relaxed text-muted-foreground">
            Monitoramento, análise e estratégia judicial.
          </p>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;
