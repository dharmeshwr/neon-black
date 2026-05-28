"use client";

import { FileTextIcon } from "@phosphor-icons/react";
import { Easing, motion, Variants } from "motion/react";

const sharpEase: Easing = [0.16, 1, 0.3, 1];

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const slideUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: sharpEase },
  },
};

export default function TermsAndConditionsSoft() {
  const terms = [
    {
      title: "Acceptance of Terms",
      content: "By accessing or using the Neon Black E-Tech Private Limited website (“Site”), you agree to these Terms & Conditions (“Terms”). If you disagree, please refrain from using the Site."
    },
    {
      title: "Services",
      content: [
        "Neon Black E-Tech Private Limited provides information-technology consulting, development, and related professional services.",
        "Information displayed on the website is indicative and does not constitute a binding offer.",
        "All commercial terms, timelines, and deliverables are governed exclusively by mutually signed Statements of Work (SOWs)."
      ]
    },
    {
      title: "User Obligations",
      content: "You agree not to misuse the Site, attempt unauthorised access, or infringe our intellectual property."
    },
    {
      title: "Intellectual Property",
      content: "All content, trademarks, and code on the Site are owned by Neon Black E-Tech Private Limited or its licensors. No portion may be reproduced without written consent."
    },
    {
      title: "Limitation of Liability",
      content: "To the maximum extent permitted by law, Neon Black E-Tech Private Limited shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of the Site or services."
    },
    {
      title: "Confidentiality",
      content: [
        "Any confidential or proprietary information shared by clients with Neon Black E-Tech Private Limited during the course of project discussions or execution shall be used solely for service delivery.",
        "Such information shall not be disclosed to any third party without prior written consent, except where disclosure is required by applicable law or regulatory authorities."
      ]
    },
    {
      title: "Third-Party Tools & Services",
      content: [
        "Neon Black E-Tech Private Limited may use third-party platforms, APIs, hosting providers, payment gateways, or software tools as part of service delivery.",
        "Neon Black E-Tech Private Limited does not control and shall not be responsible for outages, delays, changes, or limitations arising from such third-party services."
      ]
    },
    {
      title: "Governing Law",
      content: [
        "These Terms shall be governed by and construed in accordance with the laws of India.",
        "Any disputes arising out of or relating to these Terms or services shall be subject to the exclusive jurisdiction of the courts of Uttar Pradesh, India."
      ]
    },
    {
      title: "Payment & Billing",
      content: [
        "All payments made to Neon Black E-Tech Private Limited are strictly for IT consulting and software development services.",
        "Payments may be collected in advance or on a milestone basis as defined in the applicable Statement of Work (SOW).",
        "Once services have commenced or milestones are delivered, payments are non-refundable, subject to the Refund & Cancellation Policy."
      ]
    },
    {
      title: "No Financial Intermediation",
      content: [
        "Neon Black E-Tech Private Limited does not provide financial, investment, brokerage, escrow, wallet, or payment processing services.",
        "Neon Black E-Tech Private Limited does not collect, hold, route, or manage customer funds.",
        "All payments are made directly by clients for services rendered."
      ]
    },
    {
      title: "Changes",
      content: "Neon Black E-Tech Private Limited reserves the right to update these Terms at any time; continued use constitutes acceptance after such updates are posted."
    },
    {
      title: "Deliverables & Timeline",
      isTable: true
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-200 font-sans py-24 md:py-32 selection:bg-neutral-800 selection:text-neutral-50 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 md:px-12">

        {/* Header Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col items-center text-center mb-24 md:mb-32"
        >
          <motion.div variants={slideUp} className="mb-8">
            <span className="inline-flex items-center gap-3 px-5 py-2 bg-neutral-900/50 border border-neutral-800/60 rounded-full text-sm font-medium text-neutral-400 backdrop-blur-md shadow-sm">
              <FileTextIcon size={18} weight="regular" />
              Legal Document
            </span>
          </motion.div>

          <motion.h1 variants={slideUp} className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight text-neutral-50 mb-8 leading-[1.1]">
            Terms & <span className="text-neutral-500">Conditions</span>
          </motion.h1>

          <motion.div variants={slideUp} className="flex items-center gap-3 bg-neutral-900/30 px-6 py-3 rounded-2xl border border-neutral-800/40 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-neutral-300 animate-pulse" />
            <span className="text-sm font-medium text-neutral-400">Last Revised: March 21, 2026</span>
          </motion.div>
        </motion.div>

        {/* Terms Cards Stack Layout */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="flex flex-col gap-6 md:gap-8"
        >
          {terms.map((item, index) => (
            <motion.div
              key={index}
              variants={slideUp}
              className="bg-neutral-900/20 border border-neutral-800/40 p-8 md:p-12 rounded-[2.5rem] flex flex-col gap-6 group hover:bg-neutral-900/40 transition-colors duration-500"
            >
              {/* Card Header */}
              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-2">
                <span className="inline-flex items-center justify-center h-10 px-4 bg-neutral-800/30 text-neutral-500 font-medium text-sm rounded-full border border-neutral-800/30 self-start md:self-auto">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="text-2xl font-medium text-neutral-100 group-hover:text-white transition-colors">
                  {item.title}
                </h2>
              </div>

              {/* Card Content */}
              <div className="text-neutral-400 font-light leading-relaxed text-lg">
                {item.isTable ? (
                  <div className="flex flex-col mt-4 gap-3">
                    {/* Soft Table Header (Desktop Only) */}
                    <div className="hidden md:grid grid-cols-12 gap-6 px-6 text-sm font-medium text-neutral-500 pb-2">
                      <div className="col-span-5">Milestone</div>
                      <div className="col-span-3">Timeframe</div>
                      <div className="col-span-4">Notes</div>
                    </div>

                    {/* Soft Table Rows */}
                    {[
                      { mile: "Wireframes & Mood-board", date: "T + 7 days", note: "Review & Approve" },
                      { mile: "UI Mock-ups (All Pages)", date: "T + 14 days", note: "Two Rounds of Revision" },
                      { mile: "Dev Site on Staging URL", date: "T + 28 days", note: "Content & Images Populated" },
                      { mile: "UAT & Bug-fix", date: "T + 35 days", note: "Final Testing & Fixes" },
                      { mile: "Go-Live", date: "T + 40 days", note: "DNS Cut-over to Production" }
                    ].map((row, i) => (
                      <div
                        key={i}
                        className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 p-5 md:px-6 md:py-5 bg-neutral-800/20 rounded-2xl border border-neutral-800/30 items-center hover:bg-neutral-800/40 transition-colors"
                      >
                        <div className="md:col-span-5 text-neutral-200 font-medium">{row.mile}</div>
                        <div className="md:col-span-3 text-neutral-400 font-mono text-sm">{row.date}</div>
                        <div className="md:col-span-4 text-neutral-500 text-sm md:text-base">{row.note}</div>
                      </div>
                    ))}
                  </div>
                ) : Array.isArray(item.content) ? (
                  <div className="flex flex-col gap-5">
                    {item.content.map((line, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="mt-2.5 w-1.5 h-1.5 rounded-full bg-neutral-700 flex-shrink-0" />
                        <span className="text-neutral-300">{line}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-neutral-300">{item.content}</p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
