import Paper from "@mui/material/Paper";
import type { ReactNode } from "react";
import { BrandMark } from "../../shared";

export const AuthFrame = ({ children }: { children: ReactNode }) => (
  <main className="grid min-h-screen grid-cols-1 gap-2.5 bg-canvas p-2.5 md:grid-cols-[minmax(340px,0.92fr)_minmax(460px,1.08fr)] md:gap-4.5 md:p-4.5">
    <aside className="brand-hatch relative isolate flex min-h-[160px] flex-col justify-between overflow-hidden rounded-panel bg-forest-950 p-5 text-[#f5f7f1] sm:min-h-[190px] md:min-h-[calc(100vh-36px)] md:p-8.5">
      <div className="z-10" aria-label="FrotaPrime">
        <BrandMark size="md" tone="light" />
      </div>

      <img
        className="brand-image-mask pointer-events-none absolute -right-[8%] -bottom-[16%] -z-10 h-[112%] w-[78%] object-cover object-center opacity-58 sm:w-[68%] md:-right-[9%] md:bottom-[14%] md:h-[61%] md:w-full md:opacity-78"
        src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=85"
        alt="Automóvel em exposição"
      />

      <div className="z-10 mt-auto flex flex-col gap-2 font-display text-[26px] font-semibold leading-[0.98] md:mt-0 md:text-[clamp(29px,3.8vw,56px)]">
        <span>FROTA PRIME</span>
        <span className="font-sans text-[10px] font-bold tracking-[1.5px] leading-[1.4] text-lime-brand">
          PORTAL DE ACESSO
        </span>
      </div>

      <span
        aria-hidden="true"
        className="absolute right-5 bottom-5.5 text-[10px] tabular-nums text-[#f5f7f1]/65 md:right-8.5 md:bottom-9 md:text-[11px]"
      >
        01 / 26
      </span>
    </aside>

    <Paper
      component="section"
      className="grid min-h-0 place-items-center rounded-panel border border-border-panel bg-surface px-5.5 pt-9.5 pb-7.5 md:min-h-[calc(100vh-36px)] md:px-12 md:py-14"
    >
      {children}
    </Paper>
  </main>
);
