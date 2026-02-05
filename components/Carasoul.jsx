'use client';

import { useState, useEffect, useCallback } from "react";
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiArrowRight } from "react-icons/fi";

const slides = [
  {
    image: "/visite.png",
    title: "Visite pédagogique au CTIME",
    category: "Éducation",
    shortText: "Accueil d'un groupe d'étudiants de l'Institut d'Optique et de Mécanique de Précision pour une immersion technique.",
    fullText: "Au programme : démonstrations d’essais mécaniques, étalonnage d’instruments de précision, métrologie appliquée et rétro-ingénierie. Une journée riche en échanges illustrant notre engagement à rapprocher le monde académique de l’univers industriel."
  },
  {
    image: "/1730887992495-imageonline.co-merged.jpg",
    title: "Inauguration FONDERIE EURO MOTEUR",
    category: "Partenariat",
    shortText: "Le CTIME, partenaire technique à l'inauguration du complexe FONDERIE EURO MOTEUR à Magra.",
    fullText: "Le complexe est spécialisé dans la production de pièces pour divers véhicules industriels et engins, d'une capacité de 10 000 T/An. Équipé de machines de dernière génération, il emploie 200 salariés, majoritairement des jeunes."
  },
  {
    image: "/ALGEST 2024.jpg",
    title: "Participation à ALGEST 2024",
    category: "Événement",
    shortText: "Présence remarquée du CTIME au salon ALGEST 2024, carrefour de la sous-traitance industrielle.",
    fullText: "Notre participation souligne notre rôle central dans l'écosystème industriel algérien, offrant des solutions de mesure et d'essais aux sous-traitants."
  },
  {
    image: "/437523900_416316127824869_7814901483781890104_n-imageonline.co-merged.jpg",
    title: "Programme PADICA",
    category: "Coopération",
    shortText: "Visite de travail des représentants de la Délégation de l'Union Européenne dans le cadre du programme PADICA.",
    fullText: "Accompagnés par la Directrice Nationale du Programme, les représentants ont pu apprécier l'évolution technique et les capacités du centre."
  },
  {
    image: "/IMG_3436-imageonline.co-merged.jpg",
    title: "Formation Science des Matériaux",
    category: "Formation",
    shortText: "Session de formation organisée par le CTIME dans le cadre du programme PADICA à l'INPED Boumerdas.",
    fullText: "Une session intitulée 'Introduction à la science des matériaux' qui s'est déroulée du 24 au 26 Décembre 2023, visant à renforcer les compétences techniques locales."
  }
];

export default function ModernCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (!isHovering) {
      const interval = setInterval(nextSlide, 6000);
      return () => clearInterval(interval);
    }
  }, [isHovering, nextSlide]);

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 1.1
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
        scale: { duration: 0.7 }
      }
    },
    exit: (direction) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.9,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 }
      }
    })
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <div
        className="relative group h-[500px] md:h-[600px] rounded-[2rem] overflow-hidden shadow-2xl bg-black"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0"
          >
            {/* Background Image with Parallax-like movement */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
            />

            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent hidden md:block" />

            {/* Content Container */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
              <div className="max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <span className="inline-block px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-bold tracking-widest uppercase mb-4 shadow-lg shadow-red-600/30">
                    {slides[currentSlide].category}
                  </span>

                  <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight drop-shadow-2xl">
                    {slides[currentSlide].title}
                  </h2>

                  <p className="text-gray-200 text-lg md:text-xl mb-8 leading-relaxed max-w-2xl font-medium drop-shadow-lg">
                    {slides[currentSlide].shortText}
                  </p>

                  <div className="flex flex-wrap gap-4">
                    <Link href="/Actualites">
                      <button className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-red-600 hover:text-white transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl flex items-center gap-2">
                        En savoir plus <FiArrowRight className="text-xl" />
                      </button>
                    </Link>

                    <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold rounded-2xl hover:bg-white/20 transition-all duration-300">
                      Nos activités
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls */}
        <div className="absolute bottom-8 right-8 md:bottom-16 md:right-16 flex items-center gap-4 z-20">
          <button
            onClick={prevSlide}
            className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-all duration-300 group"
          >
            <FiChevronLeft className="text-2xl group-hover:-translate-x-1 transition-transform" />
          </button>

          <button
            onClick={nextSlide}
            className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-all duration-300 group"
          >
            <FiChevronRight className="text-2xl group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Progress Indicators */}
        <div className="absolute bottom-8 left-8 md:bottom-16 md:left-16 flex gap-2 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentSlide ? 1 : -1);
                setCurrentSlide(idx);
              }}
              className="relative h-1.5 transition-all duration-500 rounded-full bg-white/20 overflow-hidden"
              style={{ width: currentSlide === idx ? '60px' : '20px' }}
            >
              {currentSlide === idx && (
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 6, ease: "linear" }}
                  className="absolute inset-0 bg-red-600"
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// For backward compatibility
export const CarouselDefault = ModernCarousel;
