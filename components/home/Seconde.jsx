"use client";
import { CarouselDefault } from "../Carasoul";
import { motion } from "framer-motion";

export default function Second() {
  return (
    <section className="relative w-full flex flex-col items-center pt-16 pb-8 px-6 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Main Title with Gradient Animation */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 text-center mb-12"
      >
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
          <span className="text-white">Votre </span>
          <span className="relative">
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent">
              Compagnon
            </span>
            <motion.span
              className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-red-600 rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            />
          </span>
          <span className="text-white"> vers </span>
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent">
              la Qualité
            </span>
            {/* Glow effect */}
            <span className="absolute -inset-2 bg-red-500/20 blur-xl rounded-lg -z-10" />
          </span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto"
        >
          Excellence en métrologie et essais mécaniques depuis notre création
        </motion.p>
      </motion.div>

      {/* Section Title with decorative elements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="relative z-10 flex items-center gap-4 mb-8"
      >
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-red-500" />
        <h4 className="text-white text-xl md:text-2xl font-semibold tracking-wide">
          Actualités
        </h4>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-red-500" />
      </motion.div>

      {/* Carousel Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="relative z-10 w-full max-w-6xl"
      >
        {/* Decorative frame around carousel */}
        <div className="absolute -inset-4 bg-gradient-to-r from-red-500/10 via-transparent to-red-500/10 rounded-3xl blur-xl pointer-events-none" />

        <div className="relative">
          <CarouselDefault />
        </div>
      </motion.div>

      {/* Decorative floating elements */}
      <div className="absolute top-1/4 left-10 w-3 h-3 bg-red-500/40 rounded-full animate-float" />
      <div className="absolute top-1/3 right-16 w-2 h-2 bg-white/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-1/4 left-1/4 w-4 h-4 bg-red-400/20 rounded-full animate-float" style={{ animationDelay: '2s' }} />
    </section>
  );
}
