"use client";

import { LockKeyIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react";
import { motion, Variants } from "motion/react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function PrivacyPolicySoft() {
  const privacyData = [
    {
      title: "Data We Collect",
      content: "We collect limited personal information such as name, email address, phone number, and message details that you voluntarily provide through website forms or direct communications."
    },
    {
      title: "How We Use Your Data",
      content: [
        "Respond to your inquiries",
        "Communicate about our services",
        "Maintain internal records for client support",
        "We do not sell, trade, or share your personal data with third parties for marketing purposes. Your data is used exclusively to communicate with you regarding our services or respond to inquiries."
      ]
    },
    {
      title: "Cookies and Tracking",
      content: "Any future use of cookies or analytics tools will comply with applicable data protection laws and user consent requirements."
    },
    {
      title: "Data Security",
      content: "All contact form submissions are transmitted via SSL/HTTPS. Neon Black E-Tech Private Limited follows industry-standard technical and organizational measures to prevent unauthorized access, loss, or misuse of personal data."
    },
    {
      title: "Policy Updates",
      content: "Neon Black E-Tech Private Limited may update this Privacy Policy from time to time. Each update will be posted on this page with the date of last revision."
    },
    {
      title: "Contact Us",
      content: "For any questions regarding this Privacy Policy, contact us.",
      email: "neonblacketechprivatelimited@gmail.com"
    },
    {
      title: "Data Retention",
      content: "Neon Black E-Tech Private Limited retains personal data collected through the website only for as long as necessary to respond to inquiries or provide services. Data is securely deleted or anonymized once it is no longer required."
    },
    {
      title: "Third-Party Services",
      content: [
        "Neon Black E-Tech Private Limited may use third-party service providers (hosting, email, analytics) to deliver services.",
        "These parties process data only on our instructions.",
        "Neon Black E-Tech Private Limited does not authorize third parties to use data for marketing. We recommend reviewing external privacy policies."
      ]
    },
    {
      title: "Legal Compliance",
      content: "Neon Black E-Tech Private Limited may disclose personal data where required by law, regulation, or legal process, including for audit or regulatory purposes, while taking steps to protect client privacy."
    },
    {
      title: "No Financial Data Collection",
      content: "Neon Black E-Tech Private Limited does not collect, store, process, or transmit sensitive financial information such as bank account details, card details, UPI IDs, wallet information, or payment credentials through its website."
    }
  ];

  return (
    <section className="min-h-screen bg-[#0a0a0a] text-neutral-200 font-sans selection:bg-neutral-800 selection:text-neutral-50 overflow-hidden">

      {/* 1. HERO: Centered, soft, flowing glass header */}
      <div className="pt-40 pb-24 px-6 md:px-12 max-w-4xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-3 px-5 py-2 bg-neutral-900/50 border border-neutral-800/60 rounded-full text-sm font-medium text-neutral-400 backdrop-blur-md shadow-sm">
            <LockKeyIcon size={16} weight="regular" className="text-neutral-300" />
            Legal Framework
          </span>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-5xl md:text-7xl font-medium tracking-tight text-neutral-50 mb-10"
        >
          Privacy Protocol
        </motion.h1>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex items-center gap-3 bg-neutral-900/30 px-5 py-2.5 rounded-[1.5rem] border border-neutral-800/40 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-neutral-300 animate-pulse" />
          <span className="text-sm font-medium text-neutral-400">Last Revised: March 21, 2026</span>
        </motion.div>
      </div>

      {/* 2. CONTENT: Floating glass-morphic cards */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 pb-32 flex flex-col gap-6">
        {privacyData.map((item, index) => (
          <motion.div
            key={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={fadeUp}
            className="bg-neutral-900/20 border border-neutral-800/40 rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row gap-6 md:gap-12 hover:bg-neutral-900/40 transition-all duration-500 group"
          >
            {/* Left Column: Number and Title */}
            <div className="md:w-1/3 flex flex-col items-start gap-5">
              <span className="text-neutral-500 font-medium text-sm px-3 py-1 bg-neutral-800/30 rounded-full border border-neutral-800/30">
                0{index + 1}
              </span>
              <h2 className="text-2xl font-medium text-neutral-200 group-hover:text-neutral-50 transition-colors duration-300">
                {item.title}
              </h2>
            </div>

            {/* Right Column: Content */}
            <div className="md:w-2/3">
              <div className="text-lg font-light text-neutral-400 leading-relaxed">
                {Array.isArray(item.content) ? (
                  <div className="flex flex-col gap-4">
                    {item.content.map((line, i) => (
                      <div key={i} className="flex gap-4">
                        <span className="text-neutral-600 select-none">—</span>
                        <span className="text-neutral-300">{line}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-neutral-300">{item.content}</p>
                )}

                {/* Contact Email: Soft Pill Button Style */}
                {item.email && (
                  <div className="mt-8">
                    <a
                      href={`mailto:${item.email}`}
                      className="inline-flex items-center gap-3 px-6 py-3 bg-neutral-800/30 hover:bg-neutral-800/60 text-neutral-200 rounded-full border border-neutral-700/50 hover:border-neutral-500 transition-all duration-300 shadow-sm"
                    >
                      <EnvelopeSimpleIcon size={20} weight="light" />
                      <span className="text-base font-medium">{item.email}</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
