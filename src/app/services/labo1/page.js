'use client';

import Link from 'next/link';
import React from 'react';
import { FaRulerCombined, FaCogs, FaDraftingCompass, FaCheckCircle, FaObjectGroup } from 'react-icons/fa';
import Image from 'next/image';
import { motion } from 'framer-motion';

const LaboratoireDeMetrologie = () => {
  const services = [
    { icon: <FaRulerCombined className="text-5xl text-red-500 mb-6" />, title: "Inspection d'engrenage", description: "Étalonnage précis des instruments à cote variable et des étalons de référence.", link: '/engrenage', imgSrc: '/Engrenage.png' },
    { icon: <FaCogs className="text-5xl text-red-500 mb-6" />, title: "Vérification de moyens de production", description: "Vérification des formes, des positions et des états de surface.", link: '/production', imgSrc: '/moyens de production.jpg' },
    { icon: <FaDraftingCompass className="text-5xl text-red-500 mb-6" />, title: "Etat de surface et contour de profil", description: "Détecter les caractéristiques géométriques et les caractéristiques de surface des pièces.", link: '/surface', imgSrc: '/imgonline-com-ua-collage-B6xL8tvDBCD.jpg' },
    { icon: <FaCheckCircle className="text-5xl text-red-500 mb-6" />, title: "Pièces complexes", description: "Contrôle rigoureux des moyens de production pour une qualité optimale.", imgSrc: '/téléchargement2.jpg', link: '/complexe' },
    { icon: <FaObjectGroup className="text-5xl text-red-500 mb-6" />, title: "Pièces volumineuses", description: "Réalisation de métrologie sur site pour des pièces de grandes dimensions.", link: '/volumineuses', imgSrc: '/39-imageonline.co-merged.jpg' },
    { icon: <FaObjectGroup className="text-5xl text-red-500 mb-6" />, title: "Digitalisation 3D", description: "Numérisation haute précision pour la rétro-conception et le contrôle qualité.", link: '/Digitalisation', imgSrc: '/imgonline-com-ua-twotoone-Xqs0kucM0vXfxunV.jpg' },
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
            src="/Equipements-CTIME.jpg"
            alt="Laboratoire de Métrologie Dimensionnelle"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col items-center justify-end pb-12">
            <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 drop-shadow-sm text-center px-4">
              Laboratoire de Métrologie Dimensionnelle
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mt-4 max-w-3xl text-center px-4 font-light">
              Garantissez la précision de vos mesures avec nos services d'étalonnage et de contrôle de haute technologie.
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
            <h2 className="text-3xl font-bold mb-6 text-red-400">L'Art de la Mesure Précise</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              La métrologie dimensionnelle est le pilier de la qualité industrielle. Elle assure la conformité, l'interchangeabilité et la performance de vos composants mécaniques.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Why Card */}
            <motion.div variants={itemVariants} className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-6 border-b border-red-500/30 pb-4 inline-block">Pourquoi contrôler ?</h3>
              <ul className="space-y-4">
                {[
                  { label: "Précision", text: "Des mesures exactes pour une qualité irréprochable." },
                  { label: "Conformité", text: "Respect strict des normes et spécifications techniques." },
                  { label: "Optimisation", text: "Identification des écarts pour améliorer vos processus." },
                  { label: "Confiance", text: "Fiabilisation de vos produits finis auprès de vos clients." }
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
              <h3 className="text-2xl font-bold text-white mb-6 border-b border-red-500/30 pb-4 inline-block">Paramètres Mesurés</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <span className="text-red-500 text-xl font-bold">•</span>
                  <span className="text-gray-300"><strong className="text-white">Dimensions géométriques :</strong> Longueur, largeur, hauteur, angles.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-red-500 text-xl font-bold">•</span>
                  <span className="text-gray-300"><strong className="text-white">GD&T :</strong> Tolérancement dimensionnel et géométrique complet.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-red-500 text-xl font-bold">•</span>
                  <span className="text-gray-300"><strong className="text-white">États de surface :</strong> Analyse fine de la rugosité et de la texture.</span>
                </li>
              </ul>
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
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-white">Nos Services</span>
            <div className="absolute w-24 h-1 bg-red-500 bottom-[-10px] left-1/2 transform -translate-x-1/2 rounded-full"></div>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

export default LaboratoireDeMetrologie;
