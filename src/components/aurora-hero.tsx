
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const AuroraHero = () => {
  return (
    <section className="relative grid min-h-screen place-content-center overflow-hidden bg-gradient-to-br from-[#191970] via-background to-background px-4 py-24 text-gray-200">
      <div className="relative z-10 flex flex-col items-center">
        <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-1.5 inline-block rounded-full bg-gray-600/50 px-3 py-1.5 text-sm"
        >
          EduPulse
        </motion.span>
        <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="max-w-3xl bg-gradient-to-br from-white to-gray-400 bg-clip-text text-center text-3xl font-medium leading-tight text-transparent sm:text-5xl sm:leading-tight md:text-7xl md:leading-tight"
        >
          Empowering Student Wellbeing
        </motion.h1>
        <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="my-6 max-w-xl text-center text-base leading-relaxed md:text-lg md:leading-relaxed"
        >
          A proactive mental health and wellbeing platform designed for the modern educational landscape. Bridge the gap between academic performance and emotional health.
        </motion.p>
        <Link href="/login" passHref>
          <motion.button
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.5, duration: 0.5 }}
            whileHover={{
              scale: 1.015,
            }}
            whileTap={{
              scale: 0.985,
            }}
            className="group relative flex w-fit items-center gap-1.5 rounded-full border border-primary/50 bg-gray-950/10 px-6 py-3 text-gray-50 transition-colors hover:bg-gray-950/50"
          >
            Get Started
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </motion.button>
        </Link>
      </div>
      
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
          <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
          <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_800px_at_50%_200px,#6495ed22,transparent)]"></div>
      </div>
    </section>
  );
};
