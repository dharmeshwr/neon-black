"use client";

import { CheckCircleIcon, QuotesIcon } from "@phosphor-icons/react";

const testimonials = [
  {
    id: "01",
    company: "Growfast",
    fullCompany: "Growfast Commerce Pvt Ltd",
    author: "Rohit Anand",
    role: "Engineering Manager",
    quote:
      "The internal tooling Neon Black E-Tech Private Limited built for our ops team cut our manual reporting effort by half. Clean code, zero drama, delivered on time.",
  },
  {
    id: "02",
    company: "NoBroker",
    fullCompany: "NoBroker Technologies",
    author: "Priya Nambiar",
    role: "VP – Product",
    quote:
      "We handed them a messy legacy codebase and they returned a modular, well-documented system. The team clearly knew what they were doing.",
  },
  {
    id: "03",
    company: "UrbanKraft",
    fullCompany: "UrbanKraft Retail Pvt Ltd",
    author: "Deepak Choudhary",
    role: "Co-founder & CTO",
    quote:
      "Our e-commerce platform went from constant crashes to 99.9% uptime after their cloud migration. Couldn't have scaled without them.",
  },
  {
    id: "04",
    company: "PolicyX",
    fullCompany: "PolicyX Insurance Brokers",
    author: "Swati Joshi",
    role: "Head of Technology",
    quote:
      "Security compliance was our biggest blocker. Neon Black E-Tech Private Limited handled the audit trail and data encryption requirements without us having to explain them twice.",
  },
  {
    id: "05",
    company: "Shiprocket",
    fullCompany: "Shiprocket Pvt Ltd",
    author: "Manish Tiwari",
    role: "Senior Product Manager",
    quote:
      "Fast, communicative, and thorough. The API integration they delivered connected six courier partners in under three weeks.",
  },
  {
    id: "06",
    company: "LearnVista",
    fullCompany: "LearnVista EdTech",
    author: "Anjali Sharma",
    role: "Founder",
    quote:
      "As a first-time founder, I needed a tech partner who could explain trade-offs clearly. Neon Black E-Tech Private Limited did exactly that — and built something I'm proud to show investors.",
  },
];

export default function TestimonialLedger() {
  return (
    <section className="relative overflow-hidden border-t border-foreground/10 bg-[#111111] px-4 py-24 text-foreground md:px-8 lg:py-32">
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_20%_20%,rgba(32,140,239,0.14),transparent_28rem)]" />

      <div className="relative mx-auto w-full max-w-[1540px]">
        <div className="mb-16 flex flex-col items-center text-center md:mb-24">
          <span className="text-xs font-medium uppercase tracking-[0.32em] text-foreground/35">
            Client Dossier
          </span>
          <div className="mt-8 flex w-full max-w-4xl flex-col items-center gap-5 border-t border-foreground/10 pt-8 md:flex-row md:justify-between md:text-left">
            <p className="max-w-xl text-2xl font-semibold leading-tight tracking-tighter text-balance md:text-4xl">
              Trusted by Industry Leaders.
            </p>
            <p className="max-w-sm text-right text-sm leading-relaxed text-foreground/45 md:text-base">
              Direct feedback from engineering managers, founders, and product
              leads who rely on our infrastructure daily.
            </p>
          </div>
        </div>

        <div className="grid gap-4">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.id}
              className="group grid gap-5 rounded-md border border-foreground/10 bg-background/70 p-4 transition-colors duration-300  hover:bg-foreground/[0.025] md:grid-cols-[8.5rem_1fr_16rem] md:items-stretch md:gap-0 md:p-0"
            >
              <div className="flex items-center justify-between gap-4 border-foreground/10 md:flex-col md:items-start md:justify-between md:border-r md:p-6">
                <span className="font-mono text-xs text-foreground/35">
                  {testimonial.id}
                </span>
              </div>

              <div className="relative py-1 md:px-8 md:py-7">
                <QuotesIcon
                  weight="fill"
                  className="absolute -left-1 top-0 text-3xl text-highlight/20 md:left-5 md:top-6"
                />
                <p className="relative z-10 pl-8 text-xl font-medium leading-relaxed tracking-tight text-foreground/86 md:pl-10 md:text-2xl">
                  {testimonial.quote}
                </p>
              </div>

              <div className="flex flex-col justify-between gap-6 border-t border-foreground/10 pt-5 md:border-l md:border-t-0 md:p-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/35">
                    {testimonial.company}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold tracking-tighter text-foreground md:text-2xl">
                    {testimonial.author}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-foreground/45">
                  {testimonial.role} / {testimonial.fullCompany}
                </p>
              </div>

              <div
                className="hidden h-1 bg-highlight md:col-span-3 md:block"
                style={{ opacity: 0.25 + index * 0.08 }}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
