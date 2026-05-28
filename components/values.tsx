"use client";

import { ArrowUpRightIcon, ChartLineUpIcon } from "@phosphor-icons/react";

const stats = [
  {
    id: "001",
    label: "Projects Deployed",
    value: 313,
    suffix: "",
    growth: "+21% this qtr",
    desc: "Across 14 industries",
  },
  {
    id: "002",
    label: "Active Partnerships",
    value: 97,
    suffix: "",
    growth: "+8% retention",
    desc: "Long-term SLAs",
  },
  {
    id: "003",
    label: "Engineering Hours",
    value: 48.4,
    suffix: "k",
    growth: "All-time high",
    desc: "R&D Focused",
  },
  {
    id: "004",
    label: "Client Engagements",
    value: 193,
    suffix: "",
    growth: "Stable",
    desc: "Service Relationships",
  },
];

export default function StaticMetricsGridDark() {
  return (
    <section className="relative overflow-hidden border-t border-foreground/10 bg-[#10141b] px-4 py-24 text-foreground md:px-8 lg:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-45 [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-highlight/10 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-[1540px]">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-20">
          <div>
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.32em] text-foreground/35">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/10 text-highlight">
                <ChartLineUpIcon size={18} weight="bold" />
              </span>
              Performance Ledger
            </div>
            <h2 className="mt-8 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tighter text-foreground md:text-7xl lg:text-[6.5rem]">
              By the numbers.
            </h2>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-foreground/48 lg:justify-self-end lg:text-right">
            A transparent look at our operational output, engineering capacity,
            and client success metrics.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <article
              key={stat.id}
              className="group relative min-h-[260px] overflow-hidden rounded-md bg-foreground/[0.045] p-5 ring-1 ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:bg-foreground/[0.07] hover:ring-highlight/40 md:p-6 lg:min-h-[430px]"
            >
              <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-5 md:inset-x-6 md:top-6">
                <span className="font-mono text-xs text-foreground/35">
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-highlight/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-highlight ring-1 ring-highlight/20">
                  {stat.growth}
                  <ArrowUpRightIcon size={13} weight="bold" />
                </span>
              </div>


              <div className="flex h-full flex-col justify-end pt-28">

                <div className="flex items-end gap-1">
                  <span className="text-6xl font-semibold leading-[0.82] tracking-tighter text-foreground md:text-7xl lg:text-8xl">
                    {stat.value}
                  </span>
                  {stat.suffix && (
                    <span className="pb-1 text-3xl font-semibold tracking-tighter text-foreground/40">
                      {stat.suffix}
                    </span>
                  )}
                </div>

                <h3 className="mt-8 text-2xl font-semibold leading-tight tracking-tighter text-foreground md:text-3xl">
                  {stat.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/43">
                  {stat.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
