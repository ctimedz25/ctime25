"use client";

import Link from "next/link";
import React from "react";
import {
  FaRulerCombined,
  FaCogs,
  FaDraftingCompass,
  FaCheckCircle,
  FaObjectGroup,
} from "react-icons/fa";
import Image from "next/image";
import { motion } from "framer-motion";

const LaboratoireMecanique = () => {
  const services = [
    {
      icon: <FaRulerCombined className="text-5xl text-red-500 mb-6" />,
      title: "Essai de Traction",
      description: "Détermination de la limite d'élasticité, résistance à la rupture et allongement.",
      link: "/traction",
      imgSrc: "/IMG_4568.JPG",
    },
    {
      icon: <FaCogs className="text-5xl text-red-500 mb-6" />,
      title: "Essai de Dureté",
      description: "Mesures précises de la dureté (Vickers, Brinell, Rockwell) sur divers matériaux.",
      imgSrc: "/IMG_4138.JPG",
      link: "/durete",
    },
    {
      icon: <FaDraftingCompass className="text-5xl text-red-500 mb-6" />,
      title: "Essai de Charpy",
      description: "Évaluation de la résilience et de la résistance aux chocs à différentes températures.",
      imgSrc: "/Capture4.PNG",
      link: "/resilience",
    },
    {
      icon: <FaCheckCircle className="text-5xl text-red-500 mb-6" />,
      title: "Essai de Fatigue",
      description: "Analyse de la durée de vie et de l'endurance sous contraintes cycliques.",
      imgSrc: "/IMG_4413.JPG",
      link: "/nav",
    },
    {
      icon: <FaObjectGroup className="text-5xl text-red-500 mb-6" />,
      title: "Essai de Flexion",
      description: "Test de résistance à la flexion 3 points et 4 points pour matériaux rigides.",
      link: "/flexion",
      imgSrc: "/Flexion.JPG",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen relative text-white font-sans selection:bg-red-500 selection:text-white overflow-hidden">
      <div className="fixed inset-0 z-[-1] animated-gradient-bg opacity-30" />
      <div className="fixed inset-0 z-[-1] particles-bg opacity-40" />

      <div className="container mx-auto px-6 py-16">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full h-[400px] mb-12 rounded-3xl overflow-hidden shadow-2xl border border-white/10 group"
        >
          <Image
            src="/canva.png"
            alt="Laboratoire d'essais mécaniques"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col items-center justify-end pb-12">
            <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 drop-shadow-sm text-center px-4">
              Laboratoire d'Essais <span className="text-red-500">Mécaniques</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mt-4 max-w-3xl text-center px-4 font-light">
              Explorez les limites de la matière. Traction, fatigue, dureté : nous caractérisons la résistance de vos matériaux.
            </p>
          </div>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="max-w-5xl mx-auto space-y-12"
        >
          <motion.div variants={itemVariants} className="text-center">
            <h2 className="text-3xl font-bold mb-6 text-red-400">Comprendre le Comportement des Matériaux</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Les essais mécaniques sont indispensables pour valider vos choix de matériaux, assurer la sécurité des structures et innover dans vos conceptions.
            </p>
          </motion.div>

          {/* Why & Parameters Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Why Card */}
            <motion.div variants={itemVariants} className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-6 border-b border-red-500/30 pb-4 inline-block">Objectifs des Essais</h3>
              <ul className="space-y-4">
                {[
                  { label: "Sécurité", text: "Prévenir les ruptures et garantir la fiabilité." },
                  { label: "R & D", text: "Développer de nouveaux matériaux plus performants." },
                  { label: "Qualité", text: "Valider la conformité aux normes internationales." },
                  { label: "Conception", text: "Optimiser le dimensionnement des pièces." }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <span className="text-red-500 text-xl font-bold">•</span>
                    <span className="text-gray-300"><strong className="text-white">{item.label} :</strong> {item.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Parameters Card */}
            <motion.div variants={itemVariants} className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-6 border-b border-red-500/30 pb-4 inline-block">Propriétés Mesurées</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Limite élastique", "Résistance à la rupture",
                  "Allongement %", "Module d'Young",
                  "Dureté (HV, HB, HRC)", "Résilience (KCU/KCV)",
                  "Endurance en fatigue", "Ténacité (K1C)"
                ].map((param, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-300 text-sm">{param}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="mt-24"
        >
          <h2 className="text-4xl font-bold text-center mb-16 relative">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-white">Nos Tests & Essais</span>
            <div className="absolute w-24 h-1 bg-red-500 bottom-[-10px] left-1/2 transform -translate-x-1/2 rounded-full"></div>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center md:text-left">
            {services.map(({ icon, title, description, link, imgSrc }, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group relative bg-gray-900/40 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden shadow-lg transition-all hover:shadow-red-900/20 hover:border-red-500/30"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={imgSrc}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />
                </div>

                <div className="p-8 relative">
                  <div className="absolute -top-10 left-6 bg-gray-800 p-4 rounded-xl border border-white/10 shadow-lg group-hover:bg-red-600 transition-colors duration-300">
                    {React.cloneElement(icon, { className: "text-3xl text-red-500 group-hover:text-white transition-colors" })}
                  </div>

                  <h3 className="text-xl font-bold text-white mt-4 mb-3 group-hover:text-red-400 transition-colors">{title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {description}
                  </p>

                  {link ? (
                    <Link href={link} className="inline-flex items-center text-red-400 hover:text-white font-semibold transition-colors text-sm uppercase tracking-wider">
                      En savoir plus <span className="ml-2">→</span>
                    </Link>
                  ) : (
                    <span className="text-gray-500 text-sm uppercase tracking-wider cursor-not-allowed">Bientôt disponible</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default LaboratoireMecanique;
