"use client";

import { motion, Variants, Easing } from "motion/react";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import { ServiceDetail } from "@/lib/services-data";
import ProjectRequestForm from "@/components/project-request-form";

const sharpEase: Easing = [0.16, 1, 0.3, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: sharpEase } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export default function ServiceDetailClient({ service }: { service: ServiceDetail }) {
  return (
    <div className="bg-[#0a0a0a] text-neutral-200 font-sans min-h-screen selection:bg-neutral-800 selection:text-neutral-50 overflow-hidden">

      {/* ── Back link ── */}
      <div className="px-6 md:px-12 pt-12 max-w-7xl mx-auto flex justify-center md:justify-start">
        <Link
          href="/services"
          className="inline-flex items-center gap-3 px-5 py-2.5 bg-neutral-900/40 border border-neutral-800/50 rounded-full text-sm font-medium text-neutral-400 backdrop-blur-md shadow-sm hover:bg-neutral-900 hover:text-neutral-100 transition-all group"
        >
          <div className="p-1.5 bg-neutral-800/60 rounded-full group-hover:bg-neutral-700/60 transition-colors">
            <ArrowLeftIcon
              size={14}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
          </div>
          All Services
        </Link>
      </div>

      {/* ── Hero ── */}
      <section className="px-6 md:px-12 pt-20 pb-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-5xl mx-auto flex flex-col items-center text-center"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-neutral-900/30 border border-neutral-800/40 rounded-full text-xs font-medium text-neutral-500 mb-8 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
              {service.category}
            </span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-[6.5rem] tracking-tight leading-[1.05] text-neutral-50 font-medium mb-10">
            {service.title.split(" ").map((word, i, arr) =>
              i === arr.length - 1 ? (
                <span key={i} className="text-neutral-500 font-light italic ml-3">
                  {word}
                </span>
              ) : (
                <span key={i}>{word} </span>
              )
            )}
          </motion.h1>

          <motion.div variants={fadeUp} className="flex flex-col items-center gap-6 max-w-3xl">
            <p className="text-xl md:text-2xl font-light text-neutral-300 leading-relaxed">
              {service.tagline}
            </p>
            <p className="text-neutral-400 font-light leading-relaxed text-lg">
              {service.description}
            </p>

            {service.pricing && (
              <span className="inline-flex mt-6 px-6 py-2.5 bg-neutral-900/60 border border-neutral-800/60 rounded-full text-sm font-medium text-neutral-300 tracking-wide backdrop-blur-md">
                {service.pricing}
              </span>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* ── Features ── */}
      <section className="px-6 md:px-12 py-32 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-neutral-100">
              What's Included
            </h2>
            <p className="mt-4 text-neutral-500 font-light text-lg">Core capabilities and deliverables</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {service.features.map((feature, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-neutral-900/20 border border-neutral-800/40 p-10 rounded-[2.5rem] hover:bg-neutral-900/40 transition-all duration-500 group flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-10 h-10 bg-neutral-800/30 rounded-full text-sm font-medium text-neutral-500 mb-8 border border-neutral-700/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl font-medium tracking-tight mb-4 text-neutral-200 group-hover:text-neutral-50 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-400 text-base leading-relaxed font-light">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Process ── */}
      <section className="px-6 md:px-12 py-32 max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-neutral-100">
              Our Process
            </h2>
            <p className="mt-4 text-neutral-500 font-light text-lg">How we bring this to life</p>
          </motion.div>

          <div className="flex flex-col gap-6">
            {service.process.map((step, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="flex flex-col md:flex-row gap-8 md:gap-12 bg-neutral-900/30 border border-neutral-800/40 rounded-[2.5rem] p-8 md:p-12 items-start group hover:bg-neutral-900/50 transition-all duration-500"
              >
                <div className="p-5 bg-neutral-800/40 rounded-[1.5rem] flex-shrink-0 border border-neutral-700/30">
                  <span className="text-3xl font-light text-neutral-300">
                    {String(step.step).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-col justify-center pt-1 md:pt-2">
                  <h3 className="text-2xl font-medium tracking-tight text-neutral-200 group-hover:text-white transition-colors mb-4">
                    {step.title}
                  </h3>
                  <p className="text-neutral-400 font-light leading-relaxed text-lg max-w-3xl">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Deliverables ── */}
      <section className="px-6 md:px-12 py-32 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 items-center bg-gradient-to-br from-neutral-900/40 to-neutral-900/10 border border-neutral-800/50 rounded-[3rem] p-10 md:p-20 backdrop-blur-sm"
        >
          <motion.div variants={fadeUp} className="lg:col-span-5 text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-neutral-100">
              What you'll receive
            </h2>
            <p className="mt-6 text-neutral-400 font-light leading-relaxed text-lg">
              Every engagement ends with a complete, documented handover —
              giving your team full ownership of the work in a ready-to-scale format.
            </p>
          </motion.div>

          <motion.ul variants={stagger} className="lg:col-span-7 flex flex-col gap-4">
            {service.deliverables.map((item, i) => (
              <motion.li
                key={i}
                variants={fadeUp}
                className="flex items-center gap-6 p-6 bg-neutral-900/40 border border-neutral-800/40 rounded-2xl group hover:bg-neutral-800/40 transition-all duration-300"
              >
                <div className="p-2.5 bg-neutral-800/60 rounded-full border border-neutral-700/50 group-hover:scale-110 transition-transform">
                  <ArrowRightIcon
                    size={16}
                    className="text-neutral-300 group-hover:text-white transition-colors"
                  />
                </div>
                <span className="text-neutral-300 font-light text-lg group-hover:text-white transition-colors">
                  {item}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </section>

      <ProjectRequestForm defaultService={service.title} />
    </div>
  );
}
