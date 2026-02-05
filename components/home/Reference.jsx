'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function NosClients() {
  const logos = [
    { src: "/sn.png", name: "SN" },
    { src: "/pt.png", name: "PT" },
    { src: "/tassili.png", name: "Tassili" },
    { src: "/somemi.png", name: "Somemi" },
    { src: "/chaoui.png", name: "Chaoui" },
    { src: "/Euromoteur.png", name: "Euromoteur" },
  ];

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900" />

      {/* Animated glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{
            x: [0, -30, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px]"
        />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Glass container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative p-10 md:p-16 rounded-[2.5rem] bg-white/[0.02] backdrop-blur-2xl border border-white/10 shadow-2xl overflow-hidden"
        >
          {/* Decorative border gradient */}
          <div className="absolute inset-0 rounded-[2.5rem] p-px bg-gradient-to-b from-white/20 via-transparent to-white/5 -z-10" />

          {/* Floating decorative elements */}
          <div className="absolute top-10 right-10 w-20 h-20 border border-white/5 rounded-full" />
          <div className="absolute bottom-10 left-10 w-32 h-32 border border-white/5 rounded-full" />
          <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-purple-400/50 rounded-full animate-pulse" />
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-blue-400/50 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 text-sm text-purple-300 font-medium mb-4">
              Ils nous font confiance
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              Nos{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Clients
              </span>
            </h2>
          </motion.div>

          {/* Logo Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-8">
            {logos.map((logo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.08,
                  y: -8,
                }}
                className="group relative"
              >
                <div className="relative aspect-square w-full max-w-[160px] mx-auto p-6 rounded-3xl bg-white/[0.03] backdrop-blur-sm border border-white/5 hover:border-white/20 hover:bg-white/[0.06] transition-all duration-500 overflow-hidden">

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-3xl" />
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-3xl blur-xl" />
                  </div>

                  {/* Logo image */}
                  <div className="relative h-full flex items-center justify-center">
                    <img
                      src={logo.src}
                      alt={`${logo.name} Logo`}
                      className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all duration-500"
                    />
                  </div>

                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-16 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />

          {/* Stats or CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-gray-400 text-lg">
              Rejoignez nos partenaires et bénéficiez de notre expertise industrielle
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
