"use client";

import React from 'react';
import ProjectRequestForm from '@/components/project-request-form';
import Link from 'next/link';
import {
  ArrowRightIcon,
  DeviceMobileIcon,
  PlugsConnectedIcon,
  BuildingsIcon,
  CloudIcon,
  GitMergeIcon,
  BezierCurveIcon,
  ShieldCheckIcon,
  FacebookLogoIcon,
  TwitterLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  CodeIcon,
  WarningIcon,
  HandshakeIcon,
  StorefrontIcon,
  Icon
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

export default function ServicesDarkSoft() {
  const services: { slug: string; title: string; description: string; icon: Icon; subtext: string; isCompliance?: boolean; warningText?: string }[] = [
    {
      slug: "software-development",
      title: "Software Development",
      description: "End-to-end engineering of robust software ecosystems. We translate complex business requirements into high-performance, scalable custom solutions using modern agile methodologies.",
      icon: CodeIcon,
      subtext: "Full-cycle development from concept to deployment."
    },
    {
      slug: "web-mobile-apps",
      title: "Web & Mobile App",
      description: "Cross-platform excellence using Flutter and React. We architect seamless user experiences that maintain consistency and performance across all devices and operating systems.",
      icon: DeviceMobileIcon,
      subtext: "Accelerated deployment with enterprise-grade architecture."
    },
    {
      slug: "ecommerce-development",
      title: "E-Commerce Development",
      description: "Full-featured online stores built for conversion. We develop scalable e-commerce platforms with secure payment gateways, inventory management, and seamless shopping experiences tailored for your business.",
      icon: StorefrontIcon,
      subtext: "Starting at ₹25,000 — end-to-end store setup & launch."
    },
    {
      slug: "business-consultancy",
      title: "Business Consultancy",
      description: "Strategic guidance to align your technology investments with business outcomes. We assess your current setup, identify growth opportunities, and deliver actionable roadmaps for digital transformation.",
      icon: HandshakeIcon,
      subtext: "Consultation fee ₹2,000 — one-on-one expert session."
    },
    {
      slug: "cloud-devops",
      title: "Cloud & DevOps",
      description: "Cloud-native strategy on AWS and Azure. We focus on automated scaling, CI/CD pipelines, and cost-efficiency to ensure 99.9% uptime reliability for mission-critical apps.",
      icon: CloudIcon,
      subtext: "Reducing technical debt through optimized resource allocation."
    },
    {
      slug: "systems-apis",
      title: "Systems & APIs",
      description: "Unify your technology stack with bespoke API orchestrations. We bridge disparate systems via REST, SOAP, and GraphQL to eliminate operational silos and optimize data flow.",
      icon: PlugsConnectedIcon,
      subtext: "Secure, high-throughput system orchestration.",
    },
    {
      slug: "internal-tools",
      title: "Internal Tools",
      description: "Empower your team with custom dashboards and automated workflows. We utilize n8n, Zapier, and event-driven webhooks to reduce manual overhead and improve reporting accuracy.",
      icon: GitMergeIcon,
      subtext: "Custom BI dashboards and workflow optimization tools."
    },
    {
      slug: "cybersecurity",
      title: "Cybersecurity",
      description: "Rigorous protection for your digital assets. We combine automated testing suites with zero-trust security principles to ensure resilience against threats and bugs.",
      icon: ShieldCheckIcon,
      subtext: "Full-spectrum load testing and vulnerability audits.",
      isCompliance: true,
      warningText: "Requires strict non-disclosure and infrastructure access clearance."
    },
    {
      slug: "ux-product-design",
      title: "UI/UX Design",
      description: "Where aesthetics meet utility. Our design philosophy centers on intuitive navigation and visual storytelling that boosts engagement while maintaining a mobile-first perspective.",
      icon: BezierCurveIcon,
      subtext: "User-centric interfaces optimized for every screen."
    },
    {
      slug: "it-architecture",
      title: "IT Architecture",
      description: "Building the backbone of modern business. We design scalable backend architectures and provide strategic roadmaps to support high-volume operations without compromising speed.",
      icon: BuildingsIcon,
      subtext: "Securing data integrity across complex internal networks."
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-200 font-sans selection:bg-neutral-800 selection:text-neutral-50 overflow-hidden">

      {/* 1. HERO: Centered, Soft, Elegant */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="pt-40 pb-24 px-6 md:px-12 max-w-4xl mx-auto flex flex-col items-center text-center"
      >
        <motion.div variants={slideUp} className="mb-10">
          <span className="inline-flex items-center gap-2 px-5 py-2 bg-neutral-900/50 border border-neutral-800/60 rounded-full text-sm font-medium text-neutral-400 backdrop-blur-md shadow-sm">
            Our Capabilities
          </span>
        </motion.div>

        <motion.h1 variants={slideUp} className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.1] mb-8 text-neutral-50">
          Technical <br />
          <span className="text-highlight">Excellence.</span>
        </motion.h1>

        <motion.p variants={slideUp} className="text-neutral-400 text-lg md:text-2xl max-w-2xl font-light leading-relaxed">
          We engineer the digital foundations of modern enterprise. From initial architecture to final deployment, our solutions are built for global scale, absolute security, and speed.
        </motion.p>
      </motion.section>

      {/* 2. SERVICES GRID: Soft Floating Cards replacing the Ledger */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="px-6 md:px-12 pb-32 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div variants={bentoItem} key={index} className="h-full">
              <Link
                href={`/services/${service.slug}`}
                className="group flex flex-col h-full bg-neutral-900/20 border border-neutral-800/40 p-8 md:p-10 rounded-[2rem] hover:bg-neutral-900/40 hover:border-neutral-700/50 transition-all duration-500"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="p-4 bg-neutral-800/30 rounded-2xl group-hover:bg-neutral-800/60 transition-colors">
                    <service.icon size={28} weight="light" className="text-neutral-400 group-hover:text-neutral-200 transition-colors" />
                  </div>
                  <span className="text-neutral-600 font-medium text-sm px-4 py-1.5 bg-neutral-900/50 rounded-full border border-neutral-800/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-col flex-grow">
                  <h3 className="text-2xl md:text-3xl font-medium text-neutral-200 mb-3 group-hover:text-neutral-50 transition-colors tracking-tight">
                    {service.title}
                  </h3>

                  {service.subtext && (
                    <p className="text-sm font-medium text-neutral-500 mb-6">
                      {service.subtext}
                    </p>
                  )}

                  <p className="text-neutral-400 font-light leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <div className="mt-auto flex flex-col gap-6">
                    {service.isCompliance && (
                      <div className="bg-neutral-900/50 border border-neutral-800/50 p-4 rounded-xl flex gap-3 items-start backdrop-blur-sm">
                        <WarningIcon size={18} weight="regular" className="text-neutral-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-neutral-400 font-light leading-relaxed">
                          {service.warningText}
                        </p>
                      </div>
                    )}

                    <span className="flex items-center gap-2 text-sm font-medium text-neutral-500 group-hover:text-neutral-300 transition-colors">
                      Explore service
                      <ArrowRightIcon size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 3. INJECTED FORM */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="my-10 "
      >
        <motion.div variants={slideUp}>
          <ProjectRequestForm />
        </motion.div>
      </motion.section>

      {/* 4. CTA: Premium Glass Card replacing the Brutalist Block */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="px-6 md:px-12 pb-40 max-w-5xl mx-auto"
      >
        <motion.div variants={slideUp} className="bg-gradient-to-b from-neutral-900/50 to-transparent border border-neutral-800/40 rounded-[3rem] p-12 md:p-24 flex flex-col items-center text-center backdrop-blur-sm">
          <span className="px-5 py-2 rounded-full border border-neutral-800/50 bg-neutral-900/50 text-neutral-400 text-sm font-medium mb-10 shadow-sm">
            Initiate Project
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-neutral-200 tracking-tight leading-[1.15] mb-12 max-w-3xl">
            Transform your vision into <br className="hidden md:block" />
            <span className="text-neutral-500">deployed reality.</span>
          </h2>

          <button className="group px-8 py-4 bg-neutral-100 text-neutral-950 font-medium rounded-full hover:bg-white transition-all duration-300 flex items-center gap-3 mb-16 shadow-lg shadow-neutral-100/10 hover:shadow-neutral-100/20">
            Consult Engineers
            <ArrowRightIcon size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="flex gap-4">
            {[FacebookLogoIcon, TwitterLogoIcon, InstagramLogoIcon, LinkedinLogoIcon].map((SocialIcon, i) => (
              <a key={i} href="#" className="text-neutral-400 hover:text-neutral-100 transition-colors bg-neutral-900/80 p-3.5 rounded-full border border-neutral-800/60 hover:border-neutral-600 shadow-sm">
                <SocialIcon size={20} weight="regular" />
              </a>
            ))}
          </div>
        </motion.div>
      </motion.section>

    </div>
  );
}
