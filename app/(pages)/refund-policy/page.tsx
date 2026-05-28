"use client";

import { ShieldWarningIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react";
import { Easing, motion, Variants } from "motion/react";

const sharpEase: Easing = [0.16, 1, 0.3, 1];

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const slideUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: sharpEase },
  },
};

export default function RefundPolicySoft() {
  const policies = [
    {
      title: "Professional Services",
      content: "All services offered by Neon Black E-Tech Private Limited are professional and project‑based. Work begins only after the scope of work (SOW) is mutually agreed upon."
    },
    {
      title: "No Monetary Refunds",
      content: "Once the scope of work is finalized and project execution has commenced, payments made are non-refundable. This is because our services involve custom development, resource allocation, and intellectual effort from day one.",
    },
    {
      title: "Scope Revisions",
      content: "To ensure client satisfaction, we allow scope revisions within 14 days of project initiation. Revisions are limited to the originally agreed scope and are aimed at aligning deliverables with client expectations."
    },
    {
      title: "Project Cancellations",
      content: "Any cancellation requests will be reviewed strictly in accordance with the mutually signed Statement of Work (SOW), taking into account work completed up to the date of cancellation."
    },
    {
      title: "Why This Policy Exists",
      content: [
        "Fair allocation of resources",
        "Protection of intellectual work already completed",
        "Client flexibility through limited scope revisions"
      ]
    },
    {
      title: "No Financial or Payment Services",
      content: [
        "Neon Black E-Tech Private Limited does not provide financial, investment, brokerage, escrow, wallet, or payment processing services.",
        "All payments made to Neon Black E-Tech Private Limited are strictly towards software development and IT consulting services rendered to clients."
      ]
    },
    {
      title: "Advance Payments & Milestones",
      content: [
        "Projects may require advance payments or milestone-based billing as defined in the Statement of Work (SOW).",
        "Payments made against completed milestones are final and non-refundable."
      ]
    },
    {
      title: "Force Majeure",
      content: "Neon Black E-Tech Private Limited shall not be held liable for delays or non-performance caused by events beyond reasonable control, including natural disasters, government actions, network failures, or force majeure events."
    },
    {
      title: "Dispute Resolution & Contact",
      content: "For any concerns related to cancellations or service delivery, clients may contact us. Disputes, if any, shall be subject to the jurisdiction of courts in Uttar Pradesh, India.",
      email: "neonblacketechprivatelimited@gmail.com"
    },
  ];

  return (
    <section className="min-h-screen bg-[#0a0a0a] text-neutral-200 font-sans py-24 md:py-32 selection:bg-neutral-800 selection:text-neutral-50 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12">

        {/* Header Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="mb-20 flex flex-col items-center text-center"
        >
          <motion.div variants={slideUp} className="mb-8">
            <span className="inline-flex items-center gap-3 px-5 py-2 bg-neutral-900/50 border border-neutral-800/60 rounded-full text-sm font-medium text-neutral-400 backdrop-blur-md shadow-sm">
              <ShieldWarningIcon size={18} weight="regular" className="text-neutral-300" />
              Service Protocol
            </span>
          </motion.div>

          <motion.h1 variants={slideUp} className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight text-neutral-50 mb-8 leading-[1.1]">
            Refund & <br className="md:hidden" /> Cancellation
          </motion.h1>

          <motion.p variants={slideUp} className="max-w-2xl text-lg md:text-xl text-neutral-400 font-light leading-relaxed">
            Since we provide custom IT solutions, our policy protects the intellectual effort and resources allocated to your project.
          </motion.p>
        </motion.div>

        {/* Policies Stack */}
        <div className="flex flex-col gap-6 md:gap-8">
          {policies.map((item, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggerContainer}
              className="bg-neutral-900/20 border border-neutral-800/40 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row gap-8 md:gap-16 hover:bg-neutral-900/40 transition-all duration-500 group backdrop-blur-sm"
            >

              {/* Left Column: Number and Title */}
              <motion.div variants={slideUp} className="md:w-1/3 flex flex-col gap-5">
                <div className="flex items-center">
                  <span className="text-neutral-500 font-medium text-sm px-4 py-1 bg-neutral-900/60 rounded-full border border-neutral-800/40">
                    0{index + 1}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-medium text-neutral-200 group-hover:text-neutral-50 transition-colors duration-300 leading-tight">
                  {item.title}
                </h2>
              </motion.div>

              {/* Right Column: Content */}
              <motion.div variants={slideUp} className="md:w-2/3 flex flex-col justify-center">
                <div className="text-lg font-light text-neutral-400 leading-relaxed">
                  {Array.isArray(item.content) ? (
                    <div className="flex flex-col gap-5">
                      {item.content.map((line, i) => (
                        <div key={i} className="flex gap-4 items-start">
                          <div className="mt-2.5 w-1.5 h-1.5 rounded-full bg-neutral-600 shrink-0 group-hover:bg-neutral-400 transition-colors" />
                          <span className="text-neutral-300">{line}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-neutral-300">{item.content}</p>
                  )}

                  {/* Email Link */}
                  {item.email && (
                    <div className="mt-10">
                      <a
                        href={`mailto:${item.email}`}
                        className="inline-flex items-center gap-3 px-6 py-3 bg-neutral-800/40 text-neutral-200 rounded-full border border-neutral-700/50 hover:bg-neutral-800 hover:text-neutral-50 hover:border-neutral-600 transition-all duration-300 shadow-sm"
                      >
                        <EnvelopeSimpleIcon size={20} weight="light" />
                        <span className="text-sm font-medium tracking-wide">{item.email}</span>
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
