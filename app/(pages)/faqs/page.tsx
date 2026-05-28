"use client";

import { useState } from "react";
import { QuestionIcon, ArrowRightIcon, CaretDownIcon } from "@phosphor-icons/react";
import { motion, AnimatePresence, Variants, Easing } from "motion/react";
import { cn } from "@/lib/utils";

const softEase: Easing = [0.16, 1, 0.3, 1];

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

const slideUpItem: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: softEase }
  }
};

export default function FAQSoft() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqData = [
    {
      id: "01",
      question: "How long does a typical project take?",
      answer: "6–12 weeks for MVPs, enterprise projects vary by scope. We operate on strict sprint cycles to ensure timely delivery.",
      category: "Timeline"
    },
    {
      id: "02",
      question: "Do you work with startups or only enterprises?",
      answer: "Both—our agile model scales to fit bootstrapped startups or large corporates. We adjust our team size and velocity based on your stage.",
      category: "Engagement"
    },
    {
      id: "03",
      question: "Can you sign an NDA?",
      answer: "Yes, we provide a mutual NDA (Non-Disclosure Agreement) before any confidential discussions to ensure your IP is protected from day one.",
      category: "Legal"
    },
    {
      id: "04",
      question: "What technologies do you specialise in?",
      answer: "React, Node.js, Java, Flutter, AWS, Azure, Web3, and leading payment stacks. We remain agnostic but opinionated on stability.",
      category: "Tech Stack"
    },
    {
      id: "05",
      question: "How does pricing work?",
      answer: "Fixed‑price sprints or dedicated resource models—transparent and milestone‑based. No hidden costs; everything is defined in the SOW.",
      category: "Commercials"
    },
    {
      id: "06",
      question: "What post‑launch support do you offer?",
      answer: "30 days of free warranty for bug fixes & optional monthly maintenance SLAs for server monitoring, updates, and feature enhancements.",
      category: "Support"
    }
  ];

  return (
    <section className="min-h-screen bg-[#0a0a0a] text-neutral-200 font-sans py-24 md:py-32 selection:bg-neutral-800 selection:text-neutral-50 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 md:px-12 flex flex-col items-center">

        {/* Soft Centered Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={staggerContainer}
          className="mb-20 flex flex-col items-center text-center w-full"
        >
          <motion.div variants={slideUpItem} className="mb-8">
            <span className="inline-flex items-center gap-3 px-5 py-2 bg-neutral-900/50 border border-neutral-800/60 rounded-full text-sm font-medium text-neutral-400 backdrop-blur-md shadow-sm">
              <QuestionIcon size={18} weight="regular" />
              Knowledge Base
            </span>
          </motion.div>

          <motion.h1 variants={slideUpItem} className="text-4xl md:text-6xl font-medium tracking-tight text-neutral-100 mb-6 leading-tight">
            Common Queries
          </motion.h1>

          <motion.p variants={slideUpItem} className="max-w-xl text-lg md:text-xl text-neutral-400 font-light leading-relaxed">
            Clear answers regarding our processes, timelines, and technical capabilities.
          </motion.p>
        </motion.div>

        {/* Stacked Floating FAQ Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="w-full flex flex-col gap-4"
        >
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                variants={slideUpItem}
                className={cn(
                  "border rounded-[2rem] backdrop-blur-md transition-all duration-500 ease-out overflow-hidden group",
                  isOpen
                    ? "bg-neutral-900/60 border-neutral-700/50 shadow-lg shadow-black/20"
                    : "bg-neutral-900/20 border-neutral-800/40 hover:bg-neutral-900/40 hover:border-neutral-700/40"
                )}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left px-6 py-6 md:px-8 md:py-8 flex items-center justify-between gap-6 cursor-pointer outline-none"
                >
                  <div className="flex items-center gap-5 md:gap-8 flex-1">
                    <span className={cn(
                      "flex-shrink-0 text-sm font-medium px-4 py-1.5 rounded-full border transition-colors duration-500",
                      isOpen ? "bg-neutral-800/80 border-neutral-600 text-neutral-200" : "bg-neutral-950/50 border-neutral-800/50 text-neutral-500"
                    )}>
                      {item.id}
                    </span>
                    <h2 className={cn(
                      "text-xl md:text-2xl font-medium transition-colors duration-500",
                      isOpen ? "text-neutral-50" : "text-neutral-300 group-hover:text-neutral-100"
                    )}>
                      {item.question}
                    </h2>
                  </div>

                  <div className={cn(
                    "flex-shrink-0 p-3 rounded-full transition-all duration-500 ease-out",
                    isOpen ? "bg-neutral-800/80 text-neutral-100 rotate-180" : "bg-neutral-800/30 text-neutral-400 group-hover:bg-neutral-800/60"
                  )}>
                    <CaretDownIcon size={20} weight="bold" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: softEase }}
                    >
                      <div className="px-6 pb-8 md:px-8 md:pb-10 pt-0 ml-[4.5rem] md:ml-[6.5rem]">
                        <p className="text-lg text-neutral-400 font-light leading-relaxed pr-4 md:pr-12">
                          {item.answer}
                        </p>

                        <div className="mt-8 flex">
                          <span className="text-xs font-medium text-neutral-500 px-4 py-2 bg-neutral-950/40 rounded-full border border-neutral-800/50 backdrop-blur-sm">
                            {item.category}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Soft Footer Card CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="w-full mt-24"
        >
          <motion.div
            variants={slideUpItem}
            className="w-full bg-gradient-to-b from-neutral-900/40 to-transparent border border-neutral-800/40 rounded-[2.5rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left backdrop-blur-sm"
          >
            <p className="text-neutral-300 text-xl font-light max-w-sm">
              Still have questions regarding our process?
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-neutral-100 text-neutral-950 rounded-full font-medium hover:bg-neutral-300 transition-all duration-300 group hover:scale-[1.02] active:scale-[0.98]"
            >
              Contact Support
              <ArrowRightIcon weight="bold" className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
