"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "motion/react";
import { useState, useEffect, FormEvent } from "react";
import { XIcon, ArrowRightIcon, CaretRightIcon, ListIcon } from "@phosphor-icons/react/dist/ssr";
import { CheckCircleIcon, CircleNotchIcon } from "@phosphor-icons/react";

const leftNavLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
];
const rightNavLinks = [
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];
const navLinks = [...leftNavLinks, ...rightNavLinks];
const hideNavSectionIds = ["home-services", "home-industries"];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHero, setIsHero] = useState(true);
  const [isNavHidden, setIsNavHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsHero(window.scrollY < window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = hideNavSectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const visibleSections = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        setIsNavHidden(visibleSections.size > 0);
      },
      {
        rootMargin: "-12% 0px -45% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const openModal = () => {
    setIsMobileMenuOpen(false); // Close mobile menu if open
    setIsModalOpen(true);
  };

  const mobileMenuVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.4, ease: "easeInOut" },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.3, delay: 0.2 },
    },
  };

  const mobileItemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
    exit: {
      y: 20,
      opacity: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-4 -translate-x-1/2 left-1/2 z-50 hidden backdrop-blur-md font-sans rounded-full border-2 border-foreground/15 transition-all duration-300 ease-out md:block",
          isNavHidden && !isMobileMenuOpen
            ? "-translate-y-24 opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100",
          isHero ? "bg-transparent" : "bg-background"
        )}
      >
        <div className="h-12 px-6 md:w-[500px] md:px-10 flex items-center">
          <div className="flex w-full items-center gap-4">
            <div className="hidden md:grid w-full grid-cols-[1fr_auto_1fr] items-center gap-10">
              <div className="flex items-center justify-end gap-8">
                {leftNavLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "relative text-md transition-all duration-300 ease-out hover:text-foreground/70",
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/"
                className="z-50 border-2 border-foreground/15 bg-background rounded-full p-1 group flex items-center justify-center"
                onClick={closeMobileMenu}
              >
                <Image
                  src="/small_logo.png"
                  alt="Logo"
                  width={60}
                  height={60}
                />
              </Link>
              <div className="flex items-center justify-start gap-8">
                {rightNavLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "relative text-md transition-all duration-300 ease-out hover:text-foreground/70",
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <nav
        className={cn(
          "fixed top-4 left-0 z-50 w-full px-4 font-sans transition-all duration-300 ease-out md:hidden",
          isNavHidden && !isMobileMenuOpen
            ? "-translate-y-24 opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100"
        )}
      >
        <div
          className={cn(
            "flex h-12 w-full items-center justify-between rounded-full border-2 border-foreground/15 px-4 backdrop-blur-md",
            isHero ? "bg-transparent" : "bg-background/50"
          )}
        >
          <Link
            href="/"
            className="z-50 flex h-10 w-10 items-center justify-center"
            onClick={closeMobileMenu}
            aria-label="Go to homepage"
          >
            <Image
              src="/small_logo.png"
              alt="Logo"
              width={40}
              height={40}
              priority
            />
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="z-50 flex h-10 w-10 items-center justify-center text-foreground"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-menu"
          >
            {isMobileMenuOpen ? <XIcon size={28} /> : <ListIcon size={28} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={mobileMenuVariants}
            className="fixed inset-0 z-40 bg-background/55 text-foreground backdrop-blur-lg md:hidden flex flex-col pt-32 px-6"
          >
            <div className="flex flex-col gap-6">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%", transition: { duration: 1.2, delay: 0.1 } }}
                className="h-[1px] bg-foreground/10 mb-4"
              />

              <motion.div
                className="flex flex-col gap-6"
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={{
                  visible: { transition: { staggerChildren: 0.05 } },
                  exit: { transition: { staggerChildren: 0.05, staggerDirection: -1 } }
                }}
              >
                {navLinks.map((link) => (
                  <motion.div key={link.name} variants={mobileItemVariants}>
                    <Link
                      href={link.href}
                      onClick={closeMobileMenu}
                      className="group flex items-center justify-between py-2"
                    >
                      <span className="text-4xl font-serif font-medium tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                        {link.name}
                      </span>
                      <CaretRightIcon
                        size={24}
                        className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                      />
                    </Link>
                  </motion.div>
                ))}

                <motion.div variants={mobileItemVariants} className="mt-8">
                  <button
                    onClick={openModal}
                    className="text-left text-lg cursor-pointer font-medium text-neutral-500 hover:text-foreground transition-colors"
                  >
                    Book a call &rarr;
                  </button>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}

function BookingModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    if (!isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [isOpen]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/book-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed");

      setStatus("success");
      setTimeout(() => {
        onClose();
        setStatus("idle");
      }, 2000);
    } catch {
      setStatus("error");
    }
  };

  const labelClass = "text-xs font-semibold text-neutral-400";
  const inputClass =
    "w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-neutral-600 focus:border-highlight/70 focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(32,140,239,0.12)]";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-xl"
          />

          <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto p-3 py-4 font-sans pointer-events-none md:p-6">
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 24 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
              className="relative grid max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-3xl border border-white/10 bg-background shadow-2xl pointer-events-auto md:max-w-4xl md:grid-cols-[0.9fr_1.1fr] md:overflow-hidden"
            >
              <button
                onClick={onClose}
                aria-label="Close booking modal"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-neutral-300 transition-all hover:border-white/20 hover:bg-white/[0.08] hover:text-foreground md:right-4 md:top-4 md:h-10 md:w-10"
              >
                <XIcon size={22} />
              </button>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="col-span-full flex min-h-[420px] flex-col items-center justify-center px-8 py-12 text-center"
                  >
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                      <CheckCircleIcon size={40} weight="duotone" />
                    </div>
                    <h3 className="mb-3 text-3xl font-semibold">Request received.</h3>
                    <p className="max-w-sm text-sm leading-6 text-neutral-400">
                      Our team will coordinate a schedule shortly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="contents"
                  >
                    <div className="hidden flex-col justify-between gap-8 border-r border-white/10 bg-white/[0.03] p-8 md:flex">
                      <div>
                        <div className="mb-6 flex items-center gap-3">
                          <Image
                            src="/small_logo.png"
                            alt="Neon Black"
                            width={44}
                            height={44}
                          />
                          <span className="text-sm font-semibold text-neutral-300">Neon Black</span>
                        </div>
                        <p className="mb-3 text-sm font-semibold text-highlight">Consultation</p>
                        <h2 className="max-w-xs text-3xl font-semibold leading-tight md:text-4xl">
                          Tell us what you want to build.
                        </h2>
                        <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-400">
                          Share the essentials and we will follow up with a focused project call.
                        </p>
                      </div>

                      <div className="divide-y divide-white/10 border-y border-white/10 text-sm text-neutral-300">
                        <div className="flex items-center justify-between gap-4 py-3">
                          <span className="text-neutral-500">Format</span>
                          <span>Discovery call</span>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-3">
                          <span className="text-neutral-500">Focus</span>
                          <span>Scope and timeline</span>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-3">
                          <span className="text-neutral-500">Response</span>
                          <span>Within 24 hours</span>
                        </div>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-5 pt-14 md:gap-5 md:p-8">
                      <div className="md:hidden">
                        <p className="mb-2 text-sm font-semibold text-highlight">Consultation</p>
                        <h2 className="max-w-[15rem] text-2xl font-semibold leading-tight">
                          Tell us what you want to build.
                        </h2>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="name" className={labelClass}>Full name</label>
                        <input
                          required
                          name="name"
                          id="name"
                          autoComplete="name"
                          placeholder="John Doe"
                          className={inputClass}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label htmlFor="email" className={labelClass}>Email address</label>
                          <input
                            required
                            type="email"
                            name="email"
                            id="email"
                            autoComplete="email"
                            placeholder="john@company.com"
                            className={inputClass}
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="phone" className={labelClass}>Contact number</label>
                          <input
                            required
                            type="tel"
                            name="phone"
                            id="phone"
                            autoComplete="tel"
                            placeholder="+1 (555) 000-0000"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="message" className={labelClass}>Brief context</label>
                        <textarea
                          required
                          name="message"
                          id="message"
                          rows={3}
                          placeholder="Tell us about the product, website, automation, or workflow you need."
                          className={cn(inputClass, "min-h-24 resize-none md:min-h-32")}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="group mt-2 flex w-full items-center justify-center gap-3 rounded-2xl bg-highlight px-5 py-4 text-sm font-semibold text-white transition-all hover:bg-[#3a9cff] active:scale-[0.99] disabled:pointer-events-none disabled:opacity-70"
                      >
                        {status === "loading" ? (
                          <>
                            <CircleNotchIcon size={18} className="animate-spin" />
                            <span>Sending request...</span>
                          </>
                        ) : (
                          <>
                            <span>Request a call</span>
                            <ArrowRightIcon size={16} className="group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </button>

                      {status === "error" && (
                        <p className="text-center text-xs font-medium text-red-400">
                          Network error. Please try again.
                        </p>
                      )}
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
