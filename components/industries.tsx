"use client";

import { useState } from "react";
import {
  BuildingsIcon,
  GraduationCapIcon,
  ShoppingCartIcon,
  FilmSlateIcon,
  HeartbeatIcon,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

const industries = [
  {
    id: "01",
    slug: "retail",
    title: "Retail",
    subtitle: "Global Commerce",
    description:
      "Headless commerce architectures that scale to millions of SKUs without latency.",
    icon: ShoppingCartIcon,
  },
  {
    id: "02",
    slug: "edtech",
    title: "EdTech",
    subtitle: "Virtual Classrooms",
    description:
      "Low-latency video streaming and interactive LMS platforms for the modern campus.",
    icon: GraduationCapIcon,
  },
  {
    id: "03",
    slug: "healthtech",
    title: "Healthcare",
    subtitle: "Telemedicine & EHR",
    description:
      "HIPAA-compliant platforms for remote patient monitoring and secure medical data exchange.",
    icon: HeartbeatIcon,
  },
  {
    id: "04",
    slug: "proptech",
    title: "Estate",
    subtitle: "Smart Property",
    description:
      "IoT integration for smart buildings and virtual reality tour experiences.",
    icon: BuildingsIcon,
  },
  {
    id: "05",
    slug: "media",
    title: "Media",
    subtitle: "Content Delivery",
    description:
      "High-bandwidth streaming protocols and DRM protection for premium content.",
    icon: FilmSlateIcon,
  },
];

export default function IndustriesDirectory() {
  const [activeIndustry, setActiveIndustry] = useState(industries[0]);
  const ActiveIcon = activeIndustry.icon;

  return (
    <section
      id="home-industries"
      className="border-t border-foreground/10 bg-[#07080b] px-4 py-24 text-foreground md:px-8 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1540px]">
        <div className="mb-16 flex flex-col items-center text-center md:mb-24">
          <span className="text-xs font-medium uppercase tracking-[0.32em] text-foreground/35">
            Industries
          </span>
          <div className="mt-8 flex w-full max-w-4xl flex-col items-center gap-5 border-t border-foreground/10 pt-8 md:flex-row md:justify-between md:text-left">
            <p className="max-w-xl text-2xl font-semibold leading-tight tracking-tighter text-balance md:text-4xl">
              Sector expertise for complex markets.
            </p>
            <p className="max-w-sm text-right text-sm leading-relaxed text-foreground/45 md:text-base">
              Specialized digital infrastructure tailored to global sectors.
            </p>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <div className="rounded-xl border border-foreground/10 p-8">
                <div className="mb-20 flex items-start justify-between gap-8">
                  <span className="font-mono text-sm text-highlight">
                    {activeIndustry.id}
                  </span>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-foreground/10 text-foreground/70">
                    <ActiveIcon size={28} weight="light" />
                  </div>
                </div>

                <p className="mb-4 font-mono text-xs uppercase tracking-[0.28em] text-highlight">
                  {activeIndustry.subtitle}
                </p>
                <h3 className="max-w-md text-5xl font-semibold tracking-tighter text-foreground">
                  {activeIndustry.title}
                </h3>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground/45">
                  {activeIndustry.description}
                </p>

                <div className="group mt-10 inline-flex items-center gap-3 text-sm font-medium text-foreground/80">
                  <span className="border-b border-dashed border-foreground/35 pb-1">
                    Industry focus
                  </span>
                  <span>&rarr;</span>
                </div>
              </div>
            </div>
          </aside>

          <div className="border-t border-foreground/10">
            {industries.map((industry) => {
              const IndustryIcon = industry.icon;
              const isActive = activeIndustry.id === industry.id;

              return (
                <article
                  key={industry.id}
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndustry(industry)}
                  onFocus={() => setActiveIndustry(industry)}
                  className="group relative grid gap-6 border-b border-foreground/10 py-8 transition-colors duration-300 hover:bg-foreground/[0.025] focus-visible:bg-foreground/[0.025] focus-visible:outline-none md:grid-cols-[5rem_1fr_auto] md:items-center md:px-4 lg:py-10"
                >
                  <div
                    className={cn(
                      "flex items-center gap-4 text-sm transition-colors md:block",
                      isActive ? "text-highlight" : "text-foreground/30"
                    )}
                  >
                    <span className="font-mono">{industry.id}</span>
                    <span
                      className={cn(
                        "block h-px w-8 transition-colors md:mt-5",
                        isActive ? "bg-highlight" : "bg-foreground/15"
                      )}
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-start gap-4 md:items-center">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foreground/10 text-foreground/50 transition-colors group-hover:text-foreground md:hidden">
                        <IndustryIcon size={22} weight="light" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-semibold tracking-tighter text-foreground transition-transform duration-300 group-hover:translate-x-1 md:text-5xl">
                          {industry.title}
                        </h3>
                        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/35 md:text-xs">
                          {industry.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground/45 md:text-base">
                      {industry.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-5 md:justify-end">
                    <div className="hidden h-14 w-14 items-center justify-center rounded-full border border-foreground/10 text-foreground/45 transition-all duration-300 group-hover:border-foreground/25 group-hover:text-foreground md:flex">
                      <IndustryIcon size={24} weight="light" />
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/10 text-foreground/40 transition-all duration-300 group-hover:translate-x-1 group-hover:border-highlight/50 group-hover:text-foreground">
                      &rarr;
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
