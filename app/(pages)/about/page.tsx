"use client";

import {
  TargetIcon,
  EyeIcon,
  ShieldCheckIcon,
  LightningIcon,
  BrainIcon,
  ChatCircleTextIcon,
  TwitterLogoIcon,
  LinkedinLogoIcon,
  InstagramLogoIcon,
} from '@phosphor-icons/react';
import { Easing, motion, Variants } from 'motion/react';

const sharpEase: Easing = [0.16, 1, 0.3, 1];

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const slideRight: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: sharpEase }
  },
};

const slideUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: sharpEase }
  },
};

const bentoItem: Variants = {
  hidden: { opacity: 0, scale: 0.98, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: sharpEase }
  }
};

export default function AboutDarkSoft() {
  const features = [
    {
      title: "Domain Expertise",
      desc: "Deep hands-on experience across diverse sectors crafting tailored digital solutions.",
      icon: BrainIcon,
    },
    {
      title: "Efficient Delivery",
      desc: "Agile processes ensuring on-time delivery without compromising performance.",
      icon: LightningIcon,
    },
    {
      title: "Security Core",
      desc: "Products secured by design—protecting data, users, and systems from day one.",
      icon: ShieldCheckIcon,
    },
    {
      title: "Transparent Comms",
      desc: "Clear updates, honest feedback, and no hidden surprises at every stage.",
      icon: ChatCircleTextIcon,
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-200 font-sans selection:bg-neutral-800 selection:text-neutral-50 overflow-hidden">

      {/* 1. HERO: Centered, flowing, soft focal point */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="pt-40 pb-32 px-6 md:px-12 max-w-5xl mx-auto flex flex-col items-center text-center"
      >
        <motion.div variants={slideUp} className="mb-10">
          <span className="inline-flex items-center gap-3 px-5 py-2 bg-neutral-900/50 border border-neutral-800/60 rounded-full text-sm font-medium text-neutral-400 backdrop-blur-md shadow-sm">
            <div className="w-2 h-2 rounded-full bg-neutral-300 animate-pulse" />
            Neon Black E-Tech Private Limited
          </span>
        </motion.div>

        <motion.h1 variants={slideUp} className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.1] mb-8 text-neutral-50">
          Engineer <br /> <span className="text-highlight">Success.</span>
        </motion.h1>

        <motion.p variants={slideUp} className="text-neutral-400 text-xl md:text-2xl max-w-2xl font-light mb-14 leading-relaxed">
          Mathematical precision combined with creative consultancy.
        </motion.p>

        <motion.div variants={slideUp} className="flex items-center gap-5 bg-neutral-900/30 p-5 rounded-[2rem] border border-neutral-800/40 backdrop-blur-sm">
          <span className="block text-5xl font-light text-neutral-200">04</span>
          <div className="h-10 w-px bg-neutral-800"></div>
          <span className="text-sm font-medium text-neutral-500 text-left leading-snug">
            Years of <br /> Excellence
          </span>
        </motion.div>
      </motion.section>

      {/* 2. MISSION & VISION: Asymmetric staggered floating cards */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="py-24 px-6 md:px-12 max-w-6xl mx-auto flex flex-col gap-12"
      >
        <motion.div variants={slideRight} className="w-full md:w-[70%] bg-neutral-900/40 border border-neutral-800/50 rounded-[2.5rem] p-10 md:p-16 backdrop-blur-md self-start">
          <div className="flex items-center gap-6 mb-8">
            <div className="p-4 bg-neutral-800/50 rounded-2xl text-neutral-300">
              <TargetIcon size={32} weight="regular" />
            </div>
            <h3 className="text-3xl md:text-4xl font-medium text-neutral-100">Empower & Escalate</h3>
          </div>
          <p className="text-neutral-400 text-lg md:text-xl leading-relaxed font-light">
            To empower businesses with secure, scalable, and future-ready IT solutions. Our mission is rooted in excellence, driving growth from startups to enterprise giants through continuous innovation.
          </p>
        </motion.div>

        <motion.div variants={slideUp} className="w-full md:w-[70%] bg-neutral-900/40 border border-neutral-800/50 rounded-[2.5rem] p-10 md:p-16 backdrop-blur-md self-end flex flex-col md:items-end md:text-right">
          <div className="flex flex-row-reverse md:flex-row items-center gap-6 mb-8 w-full justify-end">
            <h3 className="text-3xl md:text-4xl font-medium text-neutral-100">Strategy Driven</h3>
            <div className="p-4 bg-neutral-800/50 rounded-2xl text-neutral-300">
              <EyeIcon size={32} weight="regular" />
            </div>
          </div>
          <p className="text-neutral-400 text-lg md:text-xl leading-relaxed font-light">
            To be the trusted technology partner that makes high-end innovation accessible. We aim to enhance performance and customer experiences through strategy-driven architecture.
          </p>
        </motion.div>
      </motion.section>

      {/* 3. PRINCIPLES: Symmetrical elegant 2x2 grid */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="py-32 px-6 md:px-12 max-w-7xl mx-auto"
      >
        <motion.div variants={slideUp} className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-neutral-100">The Principles</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {features.map((feat, i) => (
            <motion.div
              variants={bentoItem}
              key={i}
              className="bg-neutral-900/20 border border-neutral-800/40 p-10 rounded-[2rem] flex flex-col gap-8 hover:bg-neutral-900/40 transition-all duration-500 group"
            >
              <div className="flex justify-between items-center w-full">
                <div className="p-3 bg-neutral-800/30 rounded-xl group-hover:bg-neutral-800/60 transition-colors">
                  <feat.icon size={28} weight="light" className="text-neutral-400 group-hover:text-neutral-200 transition-colors" />
                </div>
                <span className="text-neutral-600 font-medium text-sm px-3 py-1 bg-neutral-900/50 rounded-full border border-neutral-800/30">
                  0{i + 1}
                </span>
              </div>
              <div>
                <h4 className="text-2xl font-medium mb-3 text-neutral-200 group-hover:text-neutral-50 transition-colors">{feat.title}</h4>
                <p className="text-neutral-400 font-light leading-relaxed">{feat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 4. FOUNDER QUOTE: Centered elegant card */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={staggerContainer}
        className="px-6 md:px-12 pb-40 max-w-5xl mx-auto"
      >
        <motion.div variants={slideUp} className="bg-gradient-to-b from-neutral-900/50 to-transparent border border-neutral-800/40 rounded-[3rem] p-10 md:p-24 text-center backdrop-blur-sm">
          <h3 className="text-2xl md:text-4xl font-light leading-relaxed text-neutral-300 mb-16">
            "We established Neon Black E-Tech Private Limited to bring enterprise-grade reliability to the agile world. We operate not just as developers, but as growth partners committed to long-term digital maturity."
          </h3>

          <div className="flex flex-col items-center gap-8">
            <div>
              <p className="text-xl font-medium text-neutral-200">XYZ</p>
              <p className="text-neutral-500 text-sm mt-1">Founder</p>
            </div>

            <div className="flex gap-4">
              <a href="https://linkedin.com" className="text-neutral-400 hover:text-neutral-100 transition-colors bg-neutral-900/80 p-3.5 rounded-full border border-neutral-800/60 hover:border-neutral-600 shadow-sm">
                <LinkedinLogoIcon size={20} weight="regular" />
              </a>
              <a href="https://x.com" className="text-neutral-400 hover:text-neutral-100 transition-colors bg-neutral-900/80 p-3.5 rounded-full border border-neutral-800/60 hover:border-neutral-600 shadow-sm">
                <TwitterLogoIcon size={20} weight="regular" />
              </a>
              <a href="https://instagram.com" className="text-neutral-400 hover:text-neutral-100 transition-colors bg-neutral-900/80 p-3.5 rounded-full border border-neutral-800/60 hover:border-neutral-600 shadow-sm">
                <InstagramLogoIcon size={20} weight="regular" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.section>

    </div>
  );
}
