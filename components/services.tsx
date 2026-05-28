"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  DeviceMobile,
  PenNib,
  Cube,
  Trophy,
  Megaphone,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

const services = [
  {
    id: "01",
    slug: "web-mobile-apps",
    title: "Web & mobile apps",
    category: "Apps",
    description:
      "Native and cross-platform applications built for ultimate performance, scalability, and seamless user experiences.",
    icon: DeviceMobile,
  },
  {
    id: "02",
    slug: "ux-product-design",
    title: "UX & product design",
    category: "Design",
    description:
      "Data-driven user interfaces and intuitive experiences that connect your brand with your audience on a deeper, functional level.",
    icon: PenNib,
  },
  {
    id: "03",
    slug: "product-development",
    title: "Product development",
    category: "Product",
    description: "From ideation to deployment, we engineer scalable platforms.",
    icon: Cube,
  },
  {
    id: "04",
    slug: "communication-design",
    title: "Communication design",
    category: "Brand",
    description:
      "Crafting compelling brand narratives through visual storytelling.",
    icon: Megaphone,
  },
  {
    id: "05",
    slug: "award-class-web-design",
    title: "Award-class web design",
    category: "Web",
    description:
      "Visually stunning, high-performance websites that break the mold, tell your story, and leave a lasting impression.",
    icon: Trophy,
  },
];

export default function ServicesBentoGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlug, setActiveSlug] = useState(services[0].slug);
  const [scrollDistance, setScrollDistance] = useState(0);
  const activeService =
    services.find((service) => service.slug === activeSlug) ?? services[0];

  useLayoutEffect(() => {
    const updateScrollDistance = () => {
      if (!trackRef.current) return;

      setScrollDistance(
        Math.max(0, trackRef.current.scrollWidth - window.innerWidth)
      );
    };

    updateScrollDistance();
    window.addEventListener("resize", updateScrollDistance);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateScrollDistance)
        : null;

    if (trackRef.current) {
      resizeObserver?.observe(trackRef.current);
    }

    return () => {
      window.removeEventListener("resize", updateScrollDistance);
      resizeObserver?.disconnect();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  return (
    <>
      <section
        id="home-services-mobile"
        className="border-t border-foreground/10 bg-[#05070a] px-4 py-20 text-foreground md:hidden"
      >
        <div className="mb-10">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-foreground/35">
            Services
          </p>
          <h2 className="mt-6 text-[2.65rem] font-semibold leading-[0.96] tracking-tighter text-foreground">
            End-to-end delivery. One studio. Zero bottlenecks, zero handoff
            delays.
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-foreground/45">
            Brand, product, web, mobile, and communication design under one
            roof, moving at the speed your business demands.
          </p>
        </div>

        <div className="grid gap-3">
          {services.map((service) => {
            const ServiceIcon = service.icon;

            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group block rounded-md border border-foreground/10 bg-foreground/[0.035] p-5 transition-colors duration-300 hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-highlight/60"
              >
                <div className="mb-10 flex items-start justify-between gap-5">
                  <span className="font-mono text-xs text-foreground/35">
                    {service.id}
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/10 text-foreground/45 transition-colors duration-300 group-hover:text-foreground">
                    <ServiceIcon size={20} weight="light" />
                  </span>
                </div>

                <h3 className="text-3xl font-semibold leading-tight tracking-tighter text-foreground">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-foreground/45">
                  {service.description}
                </p>

                <span className="mt-7 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-foreground/38 transition-colors duration-300 group-hover:text-foreground/75">
                  View service
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section
        id="home-services"
        ref={sectionRef}
        className="relative hidden border-t border-foreground/10 bg-[#05070a] text-foreground md:block"
        style={{ height: `calc(100vh + ${scrollDistance}px)` }}
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.div ref={trackRef} style={{ x }} className="flex h-full w-max">
            <div className="relative flex h-screen w-[86vw] shrink-0 flex-col justify-between px-6 pb-12 pt-28 md:px-[7.5vw] md:pb-16 md:pt-24">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.32em] text-foreground/35">
                  Services
                </p>
                <h2 className="mt-10 max-w-[680px] text-5xl font-semibold leading-[0.98] tracking-tighter text-foreground md:text-7xl lg:text-[5.7rem]">
                  End-to-end delivery. One studio. Zero bottlenecks, zero handoff
                  delays.
                </h2>
                <div className="mt-12 flex items-center gap-3">
                  <span className="h-1 w-1 rounded-full bg-foreground/25" />
                  <span className="h-1 w-1 rounded-full bg-foreground/25" />
                  <span className="h-1 w-1 rounded-full bg-foreground/25" />
                  <span className="h-1 w-1 rounded-full bg-foreground/25" />
                  <span className="h-1 w-1 rounded-full bg-foreground/25" />
                  <span className="text-xs font-medium uppercase tracking-[0.22em] text-foreground/35">
                    Scroll to explore
                  </span>
                </div>
              </div>

              <div className="max-w-xl text-sm leading-relaxed text-foreground/45 md:text-base">
                Brand, product, web, mobile, and communication design under one
                roof, moving at the speed your business demands.
              </div>
            </div>

            <div className="flex h-screen shrink-0">
              {services.map((service) => {
                const ServiceIcon = service.icon;
                const isActive = activeService.slug === service.slug;

                return (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onMouseEnter={() => setActiveSlug(service.slug)}
                    onFocus={() => setActiveSlug(service.slug)}
                    className={cn(
                      "group relative flex h-screen w-[78vw] shrink-0 flex-col justify-end overflow-hidden border-l border-foreground/10 px-8 pb-12 pt-24 transition-colors duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-highlight/60 md:w-[420px] md:px-10 md:pb-16 lg:w-[460px]",
                      isActive
                        ? "bg-highlight/[0.055]"
                        : "hover:bg-foreground/[0.025]"
                    )}
                  >
                    <span className="pointer-events-none absolute mt-10 left-7 select-none text-[9rem] font-light leading-none tracking-tighter text-foreground/20 transition-colors duration-500 group-hover:text-foreground/30 md:-top-12 md:left-10 md:text-[12rem] lg:text-[13.5rem]">
                      {service.id}
                    </span>

                    <div className="absolute left-8 right-8 top-8 flex items-center justify-between md:left-10 md:right-10">
                      <div></div>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/10 text-foreground/25 transition-colors duration-500 group-hover:text-foreground/60">
                        <ServiceIcon size={22} weight="light" />
                      </span>
                    </div>

                    <span
                      className={cn(
                        "mb-9 block h-px w-full transition-colors duration-500",
                        isActive ? "bg-highlight" : "bg-foreground/10"
                      )}
                    />
                    <div className="h-[200px] flex flex-col justify-between">
                      <h3 className="max-w-[340px] text-4xl font-semibold leading-[1.05] tracking-tighter text-foreground transition-transform duration-500 group-hover:-translate-y-1 md:text-5xl">
                        {service.title}
                      </h3>
                      <p className="mt-7 max-w-[340px] text-sm leading-relaxed text-foreground/42 transition-colors duration-500 group-hover:text-foreground/60">
                        {service.description}
                      </p>
                      <span className="mt-9 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-foreground/35 transition-colors duration-500 group-hover:text-foreground/75">
                        View service
                        <span className="transition-transform duration-500 group-hover:translate-x-1">
                          &rarr;
                        </span>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
