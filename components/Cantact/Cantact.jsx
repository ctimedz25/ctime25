"use client";
import React from "react";
import Cantact_One from "./Cantact_One";
import Cantact_Two from "./Cantact_Two";
import { motion } from "framer-motion";

export default function Cantact() {
  return (
    <div className="min-h-screen relative pt-24 pb-16 px-6 flex flex-col items-center">
      {/* Background stays global or per page if needed */}
      <div className="fixed inset-0 z-[-1] animated-gradient-bg opacity-30" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-6xl"
      >
        <h1 className="mb-12 text-center text-4xl md:text-5xl font-black text-white tracking-tight">
          <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent mr-3">
            N&apos;hésitez pas
          </span>
          à nous contacter !
        </h1>

        <div className="flex gap-8 flex-col lg:flex-row w-full items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex-1"
          >
            <Cantact_One />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex-1"
          >
            <Cantact_Two />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
