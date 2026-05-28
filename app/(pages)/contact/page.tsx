"use client";

import ProjectRequestForm from '@/components/project-request-form';
import {
  ArrowRightIcon,
  EnvelopeSimpleIcon,
  PhoneCallIcon,
  TwitterLogoIcon,
  InstagramLogoIcon,
  GlobeHemisphereWestIcon,
  ArrowUpRightIcon,
  LinkedinLogoIcon,
  MapPinIcon
} from '@phosphor-icons/react';
import { Easing, motion, Variants } from 'motion/react';

const sharpEase: Easing = [0.16, 1, 0.3, 1];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const slideRight: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: sharpEase }
  },
};

const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: sharpEase }
  }
};

export default function ContactDarkSoft() {
  const contactMethods = [
    {
      id: "email",
      label: "General Inquiries",
      value: "neonblacketechprivatelimited@gmail.com",
      action: "Transmit Email",
      href: "mailto:neonblacketechprivatelimited@gmail.com",
      icon: EnvelopeSimpleIcon,
    },
    {
      id: "phone",
      label: "Direct Voice Line",
      value: "+91 6393883301",
      sub: "Mon–Fri, 10:00–18:00 IST",
      action: "Initiate Call",
      href: "tel:+916393883301",
      icon: PhoneCallIcon
    }
  ];

  const socialLinks = [
    { name: "LinkedIn", href: "https://www.linkedin.com", icon: LinkedinLogoIcon },
    { name: "Twitter / X", href: "https://x.com", icon: TwitterLogoIcon },
    { name: "Instagram", href: "#", icon: InstagramLogoIcon },
    { name: "Website", href: "#", icon: GlobeHemisphereWestIcon },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-200 font-sans selection:bg-neutral-800 selection:text-neutral-100 relative overflow-hidden pt-40 pb-24">

      {/* Symmetrical, centered ambient glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-neutral-900/20 rounded-[100%] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-neutral-900/10 rounded-[100%] blur-[120px] pointer-events-none" />

      {/* 1. HERO & SOCIALS: Centered, breathable, horizontal flow */}
      <section className="px-6 md:px-12 mb-24 relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-5xl mx-auto flex flex-col items-center text-center"
        >
          <motion.h1 variants={fadeVariants} className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.1] text-neutral-50 mb-8">
            Establish <br />
            <span className="text-highlight">Contact.</span>
          </motion.h1>

          <motion.p variants={fadeVariants} className="text-lg md:text-2xl text-neutral-400 font-light max-w-2xl leading-relaxed mb-16">
            Ready to engineer your next solution? Reach out via our secure channels. Response sequence typically initiated under 24 hours.
          </motion.p>

          {/* Socials moved up to act as a floating pill-bar */}
          <motion.div variants={fadeVariants} className="flex flex-wrap justify-center gap-4 md:gap-6 w-full">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                className="group flex items-center gap-3 px-6 py-3.5 rounded-full bg-neutral-900/30 border border-neutral-800/40 hover:bg-neutral-900/60 hover:border-neutral-700/50 transition-all duration-300 backdrop-blur-md"
              >
                <link.icon size={20} weight="light" className="text-neutral-400 group-hover:text-neutral-200 transition-colors" />
                <span className="text-sm font-medium tracking-wide text-neutral-400 group-hover:text-neutral-100 transition-colors">
                  {link.name}
                </span>
              </a>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* 2. MAIN GRID: Balanced 2-Column Soft Glass Layout */}
      <section className="px-6 md:px-12 relative z-10 mb-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {contactMethods.map((method) => (
            <motion.a
              key={method.id}
              href={method.href}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={slideRight}
              className="group relative p-10 md:p-14 rounded-[2.5rem] bg-neutral-900/20 border border-neutral-800/40 backdrop-blur-md hover:bg-neutral-900/40 transition-all duration-500 flex flex-col items-center text-center text-balance overflow-hidden"
            >
              <div className="p-4 rounded-2xl bg-neutral-800/30 text-neutral-400 group-hover:text-neutral-200 group-hover:bg-neutral-800/60 transition-colors mb-6">
                <method.icon size={32} weight="light" />
              </div>

              <span className="text-sm font-medium text-neutral-500 tracking-wide mb-8 px-4 py-1.5 rounded-full bg-neutral-900/50 border border-neutral-800/30">
                {method.label}
              </span>

              <h3 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-4 text-neutral-300 group-hover:text-neutral-50 transition-colors break-words w-full">
                {method.value}
              </h3>

              {method.sub && (
                <p className="text-sm text-neutral-500 tracking-wide mb-8 font-light">
                  {method.sub}
                </p>
              )}

              <div className="mt-auto pt-8 flex items-center justify-center gap-3 text-sm font-medium tracking-wide text-neutral-400 group-hover:text-neutral-100 transition-colors">
                {method.action}
                <div className="p-2 rounded-full bg-neutral-800/40 group-hover:bg-neutral-100 group-hover:text-neutral-900 transition-colors">
                  <ArrowUpRightIcon size={16} weight="bold" className="transform group-hover:rotate-45 transition-transform" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* 3. MAP: Cinematic Full-Width Curve */}
      <section className="px-6 md:px-12 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeVariants}
          className="max-w-6xl mx-auto h-[400px] md:h-[550px] relative p-3 md:p-5 rounded-[3rem] bg-neutral-900/20 border border-neutral-800/40 backdrop-blur-md flex flex-col items-center justify-center"
        >
          {/* Floating minimal label replacing the heavy top bar */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-neutral-900/60 border border-neutral-800/50 rounded-full flex items-center gap-3 z-20 backdrop-blur-xl shadow-lg">
            <MapPinIcon size={20} weight="light" className="text-neutral-400" />
            <span className="text-xs font-medium text-neutral-300 tracking-wide">Location Coordinates</span>
          </div>

          <div className="w-full h-full relative rounded-[2.5rem] overflow-hidden bg-[#0a0a0a] isolate">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3602.4030412120796!2d81.648!3d25.458213999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjXCsDI3JzI5LjYiTiA4McKwMzgnNTIuOCJF!5e0!3m2!1sen!2sin!4v1774114927162!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale opacity-40 hover:opacity-80 transition-opacity duration-1000 object-cover"
            />
          </div>
        </motion.div>
      </section>

      {/* Form Section Spacer */}
      <div className="mt-24  relative z-10">
        <ProjectRequestForm />
      </div>

    </div>
  );
}
