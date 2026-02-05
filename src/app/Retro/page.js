'use client';

import React from 'react';
import { motion } from 'framer-motion';

const RetroConceptionPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="min-h-screen relative text-white font-sans selection:bg-red-500 selection:text-white pb-20 overflow-hidden">
      <div className="fixed inset-0 z-[-1] animated-gradient-bg opacity-30" />
      <div className="fixed inset-0 z-[-1] particles-bg opacity-40" />

      <div className="container mx-auto px-6 py-16">

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-6xl mx-auto"
        >
          {/* Main Title */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-black text-center mb-16 text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 drop-shadow-sm"
          >
            RÉTROCONCEPTION
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            {/* Image Section */}
            <motion.div variants={itemVariants} className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-violet-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <img
                src="/Capturehl.PNG"
                alt="Présentation Rétroconception"
                className="relative w-full rounded-2xl shadow-2xl border border-white/10"
              />
            </motion.div>

            {/* Introduction Text */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-colors">
                <h2 className="text-2xl font-bold text-red-400 mb-4">Notre Mission</h2>
                <p className="text-gray-300 leading-relaxed text-lg">
                  La rétro-ingénierie est le processus qui permet de redécouvrir les principes technologiques d'un objet par l'analyse de sa structure, de ses fonctions et de son fonctionnement.
                  Nous partons du réel pour recréer le modèle numérique.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-xl hover:bg-white/10 transition-colors">
                <h2 className="text-2xl font-bold text-red-400 mb-4">Numérisation 3D</h2>
                <p className="text-gray-300 leading-relaxed text-lg">
                  Grâce à des scanners 3D de pointe, nous capturons la géométrie exacte de vos pièces, même les plus complexes, pour générer un fichier CAO exploitable instantanément.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Video Section */}
          <motion.div variants={itemVariants} className="mt-20">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-white mb-2">Démonstration en Vidéo</h2>
              <div className="h-1 w-20 bg-red-500 mx-auto rounded-full"></div>
            </div>

            <div className="relative w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-black/50 aspect-video">
              <iframe
                src="/houssem.mp4"
                className="absolute top-0 left-0 w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Vidéo de Présentation"
              ></iframe>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
};

export default RetroConceptionPage;
