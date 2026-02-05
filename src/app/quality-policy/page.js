"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  FiCheckCircle,
  FiShield,
  FiAward,
  FiUsers,
  FiTrendingUp,
  FiLock,
  FiZap
} from "react-icons/fi";

export default function QualityPolicy() {
  const commitments = [
    "Mettre en œuvre et développer un SMQ efficace pour satisfaire les clients.",
    "Se conformer aux exigences des clients et fournir un niveau de services optimal.",
    "Assurer la conformité aux exigences normatives ISO/CEI 17025.",
    "Appliquer une démarche d’amélioration continue rigoureuse.",
    "Diffuser et faire respecter la politique qualité à tous les niveaux.",
    "Assurer le suivi des objectifs par des indicateurs de performance analysés."
  ];

  const impartialityPoints = [
    "Structure préservant l'impartialité et évitant les conflits d'intérêts.",
    "Gestion proactive des conflits d'intérêts auprès du personnel.",
    "Protection du personnel contre toute pression externe.",
    "Exclusion de personnel ayant des conflits réels ou potentiels.",
    "Préservation de l'intégrité du SMQ lors des changements."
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
          alt="Qualité CTIME"
          className="w-full h-full object-cover transform scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-3 mb-4"
          >
            <FiAward className="text-red-500 text-2xl" />
            <span className="text-red-400 font-bold tracking-widest uppercase text-sm">Certification ISO/CEI 17025</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-4xl md:text-6xl font-black text-white tracking-tighter"
          >
            POLITIQUE QUALITÉ
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="h-2 w-48 bg-red-600 rounded-full mt-4"
          />
        </div>
      </motion.div>

      {/* Content Section */}
      <div className="w-full max-w-6xl flex flex-col gap-12">

        {/* Intro & Commitments */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-12 p-10 bg-white/[0.03] backdrop-blur-xl rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden"
          >
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-3xl font-black text-white mb-6">Notre Engagement Excellence</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Confirmant son engagement pour une qualité de service d’un niveau international, le <span className="text-white font-bold">CTIME</span> s’attache à instaurer un système de management conforme aux exigences des clients et de l'ISO/CEI 17025 : 2017.
                Notre objectif primordial est l'accréditation progressive de toutes nos activités de laboratoire.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <span className="px-6 py-2 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 font-semibold text-sm">Satisfaction Client</span>
                <span className="px-6 py-2 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-400 font-semibold text-sm">Amélioration Continue</span>
                <span className="px-6 py-2 rounded-full bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 font-semibold text-sm">Impartialité Totale</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {commitments.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.08)" }}
                  viewport={{ once: true }}
                  className="flex flex-col gap-4 p-6 rounded-3xl bg-white/5 border border-white/5 transition-all duration-300"
                >
                  <FiCheckCircle className="text-red-500 text-2xl" />
                  <p className="text-white font-medium leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>
        </div>

        {/* Impartiality & Confidentiality */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Impartiality */}
          <motion.section
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-gradient-to-br from-blue-600/10 to-blue-900/10 backdrop-blur-xl rounded-[2.5rem] border border-blue-500/20 shadow-2xl relative overflow-hidden group"
          >
            <FiShield className="absolute -bottom-10 -right-10 text-white opacity-5 group-hover:opacity-10 transition-opacity" size={240} />
            <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-4">
              <FiShield className="text-blue-400" /> Impartialité Absolue
            </h3>
            <ul className="space-y-4">
              {impartialityPoints.map((point, idx) => (
                <motion.li
                  key={idx}
                  className="flex items-start gap-3"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                  <span className="text-gray-300">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.section>

          {/* Confidentiality & Vision */}
          <motion.section
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-gradient-to-br from-red-600/10 to-red-900/10 backdrop-blur-xl rounded-[2.5rem] border border-red-500/20 shadow-2xl flex flex-col"
          >
            <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-4">
              <FiLock className="text-red-400" /> Confidentialité
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-10">
              Le <span className="text-white font-bold">CTIME</span> s’engage à ne fournir aucun renseignement confidentiel à aucune des organisations avec lesquelles il entretient des relations. L’intégrité de vos données techniques est notre priorité absolue.
            </p>

            <div className="mt-auto p-6 rounded-3xl bg-white/5 border border-white/10 italic text-red-200">
              <FiZap className="text-red-400 mb-2" size={24} />
              "Notre développement passe par la satisfaction permanente de nos clients, l’amélioration des compétences et l’anticipation des risques."
            </div>
          </motion.section>
        </div>

        {/* Signature Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mt-12 py-10"
        >
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-red-500 to-transparent mb-8" />
          <div className="text-center group cursor-default">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 rounded-3xl bg-white/5 border border-white/10 hover:border-red-500/50 transition-all shadow-xl"
            >
              <span className="block text-gray-500 text-sm font-bold uppercase tracking-[0.2em] mb-1">Approuvé par</span>
              <span className="text-2xl font-black text-white tracking-tight">Directeur Général</span>
            </motion.div>
          </div>
        </motion.div>

      </div>

      {/* Decorative gradient orb */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[150px] pointer-events-none" />
    </div>
  );
}
