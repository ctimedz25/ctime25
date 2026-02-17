"use client";
import React from "react";
import { motion } from "framer-motion";
import { FiTarget, FiCheckCircle, FiShield, FiTrendingUp } from "react-icons/fi";

export default function PresentationCTIME() {
  const missions = [
    "Appuyer les politiques initiées par les pouvoirs publics",
    "Assistance technique aux entreprises",
    "Mise en place de bases de données techniques",
    "Rapprochement entre l'industrie et les milieux de R&D",
    "Formations spécifiques aux entreprises",
    "Études et conseils industriels"
  ];

  return (
    <div className="min-h-screen relative pt-24 pb-16 px-6 flex flex-col items-center overflow-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-[-1] animated-gradient-bg opacity-30" />
      <div className="fixed inset-0 z-[-1] particles-bg opacity-40" />

      {/* Banner Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative mb-16 w-full max-w-6xl h-[300px] md:h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl"
      >
        <img
          src="/Eprouvette-imageonline.co-merged.png"
          alt="Bannière CTIME"
          className="w-full h-full object-cover transform scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-5xl md:text-7xl font-black text-white tracking-tighter"
          >
            MISSIONS
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="h-2 w-32 bg-red-600 rounded-full mt-4"
          />
        </div>
      </motion.div>

      {/* Content Section */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12">

        {/* Missions Card */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-8 p-10 bg-white/[0.03] backdrop-blur-xl rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <FiShield size={200} className="text-white" />
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-white mb-8 flex items-center gap-4">
            <FiTarget className="text-red-500" /> Nos Missions Stratégiques
          </h2>

          <p className="mb-10 text-gray-300 text-lg leading-relaxed">
            Le Centre Technique Industriel des Industries Mécaniques et Transformatrices des Métaux à Constantine s&apos;adapte aux besoins croissants de l&apos;industrie nationale pour devenir un pôle d&apos;excellence et d&apos;appui au développement des PME/PMI.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {missions.map((mission, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-red-500/30 hover:bg-white/10 transition-all duration-300"
              >
                <FiCheckCircle className="text-red-500 flex-shrink-0" size={24} />
                <span className="text-white font-medium">{mission}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Objectifs Card */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-4 p-10 bg-gradient-to-br from-red-600/20 to-red-800/20 backdrop-blur-xl rounded-[2.5rem] border border-red-500/20 shadow-2xl flex flex-col justify-center"
        >
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6 flex items-center gap-4">
            <FiTrendingUp className="text-red-400" />Notre Vision
          </h2>
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white/10 border border-white/10">
              <p className="text-xl font-bold text-white leading-snug">
                Être la référence nationale en matière d&apos;essais, d&apos;inspection, de vérification et de certification.
              </p>
            </div>
            <p className="text-red-200 text-sm italic">
              « Au service de l&apos;excellence industrielle et de la souveraineté technologique. »
            </p>
          </div>
        </motion.section>
      </div>

      {/* Decorative gradient orb */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}