"use client";
import React from "react";
import Link from 'next/link';
import { motion } from "framer-motion";
import { WrenchScrewdriverIcon, BeakerIcon, CubeIcon, AcademicCapIcon } from "@heroicons/react/24/outline";

const services = [
  {
    step: "01",
    name: "Laboratoire d'Essais Mécaniques",
    imageUrl: "/20210322_092413.jpg",
    description: "Notre laboratoire d'essais mécaniques est équipé pour réaliser une variété d'essais sur les matériaux.",
    link: "/services/labo2",
    icon: WrenchScrewdriverIcon,
    gradient: "from-orange-500 to-red-600"
  },
  {
    step: "02",
    name: "Laboratoire de Métrologie Dimensionnelle",
    imageUrl: "/labo1.jpg",
    description: "Le laboratoire de métrologie dimensionnelle est spécialisé dans la mesure précise des dimensions.",
    link: "/services/labo1",
    icon: CubeIcon,
    gradient: "from-blue-500 to-indigo-600"
  },
  {
    step: "03",
    name: "Laboratoire d'étalonnage",
    imageUrl: "/etalo.jpeg",
    description: "Nous proposons un service professionnel d'étalonnage pour tous vos instruments de mesure.",
    link: "/etalo",
    icon: BeakerIcon,
    gradient: "from-emerald-500 to-teal-600"
  },
];

const formations = [
  {
    step: "04",
    name: "Formation en Métrologie",
    imageUrl: "/IMG_20241205_121057.jpg",
    description: "Les bases de la métrologie dimensionnelle et les techniques de mesure avancées.",
    link: "/blog",
    icon: AcademicCapIcon,
    gradient: "from-purple-500 to-pink-600"
  },
  {
    step: "05",
    name: "Formation en Matériaux",
    imageUrl: "/IMG-20241205-WA0000.jpg",
    description: "Introduction complète à la science des matériaux et leurs propriétés.",
    link: "/blog",
    icon: AcademicCapIcon,
    gradient: "from-amber-500 to-orange-600"
  },
];

const ServiceCard = ({ service, index }) => {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="relative h-[380px] w-full max-w-[320px] mx-auto [perspective:1000px]">
        <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

          {/* Front of card */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden [backface-visibility:hidden]">
            {/* Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${service.imageUrl})` }}
            />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            {/* Step number */}
            <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full bg-gradient-to-r ${service.gradient} text-white text-sm font-bold shadow-lg`}>
              {service.step}
            </div>

            {/* Icon */}
            <div className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 backdrop-blur-sm">
              <Icon className="w-6 h-6 text-white" />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                {service.name}
              </h3>
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <span className="w-8 h-0.5 bg-gradient-to-r from-red-500 to-transparent" />
                <span>Découvrir</span>
              </div>
            </div>
          </div>

          {/* Back of card */}
          <div className="absolute inset-0 rounded-3xl [transform:rotateY(180deg)] [backface-visibility:hidden] overflow-hidden">
            {/* Background with blur */}
            <div
              className="absolute inset-0 bg-cover bg-center blur-sm scale-110"
              style={{ backgroundImage: `url(${service.imageUrl})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900/95 to-black/95" />

            {/* Content */}
            <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
              {/* Icon */}
              <div className={`p-4 rounded-2xl bg-gradient-to-r ${service.gradient} mb-6 shadow-xl`}>
                <Icon className="w-8 h-8 text-white" />
              </div>

              {/* Description */}
              <p className="text-gray-300 text-base leading-relaxed mb-8">
                {service.description}
              </p>

              {/* Button */}
              <Link href={service.link}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-8 py-3 rounded-full bg-gradient-to-r ${service.gradient} text-white font-semibold shadow-xl hover:shadow-2xl transition-shadow flex items-center gap-2`}
                >
                  <span>En savoir plus</span>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const FlipCardComponent = () => {
  return (
    <section className="relative w-full min-h-screen py-20 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-transparent" />
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px]" />
      </div>

      {/* Main Container */}
      <div className="relative max-w-7xl mx-auto">
        {/* Glass container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative p-8 md:p-16 rounded-[2.5rem] bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-2xl"
        >
          {/* Decorative gradient border */}
          <div className="absolute inset-0 rounded-[2.5rem] p-px bg-gradient-to-b from-white/20 via-transparent to-white/5 -z-10" />

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">Nos Laboratoires</span> &
              <span className="text-white bg-clip-text text-transparent"> Formations</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Des équipements de pointe et une expertise reconnue pour accompagner votre excellence industrielle
            </p>
          </motion.div>

          {/* Laboratoires Section */}
          <div className="mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-12"
            >
              <div className="h-12 w-1.5 bg-gradient-to-b from-red-500 to-red-600 rounded-full" />
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  Nos Laboratoires
                </h3>
                <p className="text-gray-400">Équipements de dernière génération</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <ServiceCard key={service.name} service={service} index={index} />
              ))}
            </div>
          </div>

          {/* Formations Section */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-12"
            >
              <div className="h-12 w-1.5 bg-gradient-to-b from-purple-500 to-pink-600 rounded-full" />
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  Nos Formations
                </h3>
                <p className="text-gray-400">Développez vos compétences techniques</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {formations.map((formation, index) => (
                <ServiceCard key={formation.name} service={formation} index={index} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FlipCardComponent;
