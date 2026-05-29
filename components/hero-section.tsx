"use client";
import Balancer from 'react-wrap-balancer';
import { motion, } from 'motion/react';
import { ArrowUpRightIcon } from '@phosphor-icons/react';

export default function HeroSection() {
  return (
    <section className="font-sans flex flex-col flex-1 z-30 h-screen md:pt-24">
      <div
        className="w-full md:flex-[0.4] my-auto flex-col flex justify-between space-y-3.5 px-4 lg:pl-8 max-md:justify-center max-w-[1540px] mx-auto"
      >
        <motion.p
          initial={{ opacity: 0, y: 50, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className=" flex flex-col gap-10"
        >
          <div className='tracking-tighter text-5xl font-semibold md:text-6xl xl:text-7xl 2xl:text-8xl text-center pt-10'>
            <Balancer>
              <span className='md:whitespace-nowrap'>
                We Build & Ship.
              </span>
              <br />
              <span className='text-highlight'>
                Weeks, Not Months.
              </span>
            </Balancer>
          </div>

          <motion.a
            href="/contact"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
            className="text-lg w-fit cursor-pointer  text-foreground/90 hover:text-foreground group transition-colors inline-flex justify-center items-center gap-2 mx-auto"
          >
            <span className='transition-all ease-in border-b border-foreground/60 group-hover:border-foreground border-dashed pb-1'>  Book a call </span>
            <ArrowUpRightIcon size={20} className='group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all' />
          </motion.a>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="text-center text-foreground/50 md:max-w-1/3 mx-auto w-full max-md:mt-8 text-xl "
        >
          AI-accelerated workflows. World-class design. We take your idea from brief to a live product, fast and without cutting corners.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="text-center text-foreground/20 max-md:hidden absolute bottom-3 -translate-x-1/2 left-1/2 w-full text-xs uppercase"
        >
          AI-accelerated delivery · Brand identity · Product design · Automation · Blockchain · Web & mobile
        </motion.p>
      </div>
    </section >
  );
}
