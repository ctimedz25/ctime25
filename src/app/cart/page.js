"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  FiTarget,
  FiAward,
  FiCheckCircle,
  FiSettings,
  FiCpu,
  FiLayers,
  FiTrendingUp
} from "react-icons/fi";

export default function PresentationPage() {
  const services = [
    "Étalonnage dimensionnel de haute précision",
    "Contrôle et validation de machines CNC",
    "Mesure 3D de pièces complexes",
    "Digitalisation et Rétro-ingénierie",
    "Essais mécaniques et métallurgiques"
  ];

  return (
    <div className="min-h-screen relative pt-24 pb-16 px-6 overflow-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-[-1] animated-gradient-bg opacity-30" />
      <div className="fixed inset-0 z-[-1] particles-bg opacity-40" />

      <div className="max-w-7xl mx-auto">

        {/* Banner Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mb-24 w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-2xl"
        >
          <img
            src="/Eprouvette-imageonline.co-merged.png"
            alt="Bannière CTIME"
            className="w-full h-full object-cover transform scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-10 md:p-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-3 mb-4"
            >
              <FiAward className="text-red-500 text-3xl" />
              <span className="text-red-400 font-bold tracking-widest uppercase">Excellence Industrielle</span>
            </motion.div>
            <h1 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-none mb-6">
              PRÉSENTATION DU <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">CTIME</span>
            </h1>
            <p className="text-gray-200 text-lg md:text-xl max-w-2xl leading-relaxed">
              Le partenaire technologique de référence pour l'industrie mécanique nationale.
            </p>
          </div>
        </motion.div>

        {/* Content Sections Wrapper */}
        <div className="flex flex-col gap-24">

          {/* Section 1: Qui sommes-nous ? */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-red-600/20 to-transparent rounded-[2rem] blur-2xl" />
                <h2 className="relative text-3xl md:text-5xl font-black text-white mb-8">
                  Qui sommes-nous ?
                </h2>
              </div>
              <div className="prose prose-lg prose-invert text-gray-300 leading-relaxed space-y-6">
                <p>
                  Le <strong className="text-white">Centre Technique des Industries Mécaniques</strong> et Transformatrices des Métaux « CTIME » est un établissement public à caractère industriel et commercial, créé en 2010 sous la tutelle du <strong className="text-white">Ministère de l’Industrie</strong>.
                </p>
                <div className="pl-6 border-l-4 border-red-500/50">
                  <p className="italic text-gray-400">
                    "Nous accompagnons les entreprises industrielles avec des services de pointe pour améliorer la qualité, la précision et la compétitivité de leurs productions."
                  </p>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  <FiCpu className="text-red-400" />
                  <span className="text-sm font-bold text-gray-300">Haute Technologie</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  <FiSettings className="text-red-400" />
                  <span className="text-sm font-bold text-gray-300">Expertise Technique</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl group">
                <img
                  src="/Engrenage.png"
                  alt="Industrie CTIME"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          </div>

          {/* Section 2: Nos Valeurs (Reversed) */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-l from-blue-600/20 to-transparent rounded-[2rem] blur-2xl" />
                <h2 className="relative text-3xl md:text-5xl font-black text-white mb-8">
                  Nos Valeurs
                </h2>
              </div>
              <div className="prose prose-lg prose-invert text-gray-300 leading-relaxed space-y-6">
                <p>
                  Nous nous engageons à garantir un service d'<strong className="text-white">excellence</strong> grâce à des équipements de dernière génération et une équipe hautement qualifiée. La satisfaction de nos partenaires est au cœur de notre démarche.
                </p>
                <ul className="space-y-4 mt-4">
                  {[
                    "Engagement envers la qualité totale",
                    "Innovation technologique continue",
                    "Fiabilité et précision des résultats",
                    "Partenariat durable avec l'industrie"
                  ].map((val, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <FiCheckCircle className="text-blue-500 flex-shrink-0" />
                      <span className="text-gray-200 font-medium">{val}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl group">
                <img
                  src="/Flexion.JPG"
                  alt="Valeurs CTIME"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          </div>

          {/* Section 3: Nos Services Principaux */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[3rem] bg-white/[0.03] backdrop-blur-xl border border-white/10 p-10 md:p-16 text-center relative overflow-hidden"
          >
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

            <h2 className="text-3xl md:text-5xl font-black text-white mb-12 relative z-10">
              Nos Services Principaux
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10, backgroundColor: "rgba(255,255,255,0.08)" }}
                  className={`flex flex-col items-center justify-center gap-4 p-8 rounded-3xl bg-white/5 border border-white/10 transition-all duration-300 group ${index === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    {index === 0 && <FiTarget className="text-red-500 text-3xl" />}
                    {index === 1 && <FiSettings className="text-red-500 text-3xl" />}
                    {index === 2 && <FiCpu className="text-red-500 text-3xl" />}
                    {index === 3 && <FiLayers className="text-red-500 text-3xl" />}
                    {index === 4 && <FiTrendingUp className="text-red-500 text-3xl" />}
                  </div>
                  <h3 className="text-white font-bold text-lg leading-tight">
                    {service}
                  </h3>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
