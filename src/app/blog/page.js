'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const formationsData = [
  {
    id: 1,
    titre: 'Formation en Métrologie',
    shortDesc: 'Maîtrisez les fondamentaux de la métrologie dimensionnelle.',
    description: (
      <>
        Ce module est conçu pour les collaborateurs souhaitant acquérir une base solide en contrôle dimensionnel.
        Il couvre l'utilisation des instruments, les incertitudes de mesure et la lecture de plans selon les normes ISO.
        <br />
        <span className="block mt-4 text-red-400 font-bold border-t border-white/10 pt-4">
          ✓ Formation Théorique & Pratique
        </span>
      </>
    ),
    image: '/IMG_20241205_121057.jpg',
  },
  {
    id: 2,
    titre: 'Formation en Matériaux',
    shortDesc: 'Comprendre et caractériser le comportement mécanique.',
    description: (
      <>
        Idéale pour les techniciens et ingénieurs, cette formation approfondit la caractérisation des matériaux métalliques et polymères.
        Découvrez les essais de traction, dureté et fatigue en laboratoire.
        <br />
        <span className="block mt-4 text-red-400 font-bold border-t border-white/10 pt-4">
          ✓ Essais sur Machines & Analyse
        </span>
      </>
    ),
    image: '/canva.png',
  },
];

const FormationsPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen relative text-white font-sans selection:bg-red-500 selection:text-white pb-20 overflow-hidden">
      <div className="fixed inset-0 z-[-1] animated-gradient-bg opacity-30" />
      <div className="fixed inset-0 z-[-1] particles-bg opacity-40" />

      <div className="container mx-auto px-6 py-20">

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 drop-shadow-sm">
            Nos Formations
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
            Montez en compétence avec nos programmes d'excellence, dispensés par des experts du domaine.
          </p>
          <div className="h-1 w-24 bg-red-600 mx-auto rounded-full mt-8"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto"
        >
          {formationsData.map((formation) => (
            <motion.div
              key={formation.id}
              variants={cardVariants}
              className="group bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 shadow-2xl hover:shadow-red-900/20 hover:border-red-500/30 transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={formation.image}
                  alt={formation.titre}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h2 className="text-3xl font-bold text-white group-hover:text-red-400 transition-colors">
                    {formation.titre}
                  </h2>
                  <p className="text-gray-300 text-sm mt-2">{formation.shortDesc}</p>
                </div>
              </div>

              <div className="p-8">
                <div className="text-gray-300 leading-relaxed text-lg">
                  {formation.description}
                </div>

                <div className="mt-8">
                  <button className="w-full py-4 bg-gradient-to-r from-red-700 to-red-900 rounded-xl font-bold text-white hover:from-red-600 hover:to-red-800 transition-all shadow-lg hover:shadow-red-500/25">
                    Demander le Programme
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
};

export default FormationsPage;
