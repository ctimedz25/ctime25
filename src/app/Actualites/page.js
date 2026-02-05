"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiCalendar, FiUser, FiArrowRight, FiTag } from "react-icons/fi";

const articles = [
  {
    title: "Visite pédagogique de l’Institut d’Optique et de Mécanique de Précision au CTIME",
    date: "2024-11-15",
    author: "Admin",
    category: "Éducation",
    img: "/visite.png",
    description: "Nous avons eu le plaisir d’accueillir au CTIME un groupe d’étudiants accompagnés de leurs professeurs pour une visite technique immersive. Au programme : démonstrations d’essais mécaniques, métrologie appliquée et rétro-ingénierie."
  },
  {
    title: "Inauguration du complexe FONDERIE EURO MOTEUR",
    date: "2024-10-30",
    author: "Admin",
    category: "Industrie",
    img: "/1730887992495-imageonline.co-merged.jpg",
    description: "Le CTIME a pris part en tant que partenaire technique à l'inauguration du complexe FONDERIE EURO MOTEUR à MAGRA. Un complexe majeur d'une capacité de 10 000 T/An dédié aux véhicules industriels."
  },
  {
    title: "Salon international de la sous-traitance industrielle",
    date: "2024-10-15",
    author: "Admin",
    category: "Événement",
    img: "/ALGEST 2024.jpg",
    description: "Présence remarquée du CTIME au salon ALGEST 2024 pour accompagner les acteurs de la sous-traitance industrielle algérienne."
  },
  {
    title: "Programme PADICA",
    date: "2024-05-12",
    author: "Admin",
    category: "Coopération",
    img: "/437523900_416316127824869_7814901483781890104_n-imageonline.co-merged.jpg",
    description: "Visite de travail des représentants de l'Union Européenne au CTIME dans le cadre du programme d'appui à la diversification industrielle."
  },
  {
    title: "Formation Introduction à la science des matériaux",
    date: "2023-12-24",
    author: "Admin",
    category: "Formation",
    img: "/IMG_3436-imageonline.co-merged.jpg",
    description: "Session de formation intensive au niveau de l'INPED Boumerdas visant à renforcer les compétences techniques en science des matériaux."
  },
  {
    title: "Participation à ALGEST 2023",
    date: "2023-11-14",
    author: "Admin",
    category: "Événement",
    img: "/mo7b.jpg",
    description: "Le CTIME participe à la 8ème édition du salon international de la sous-traitance à la SAFEX Alger."
  }
];

const ArticleCard = ({ article, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="group relative flex flex-col bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden hover:border-red-500/30 transition-all duration-500 shadow-2xl"
  >
    {/* Image Container */}
    <div className="relative h-64 w-full overflow-hidden">
      <img
        src={article.img}
        alt={article.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

      {/* Category Badge */}
      <div className="absolute top-4 left-4">
        <span className="px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-bold tracking-widest uppercase shadow-lg shadow-red-600/30">
          {article.category}
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="p-8 flex flex-col flex-grow">
      <div className="flex items-center gap-4 text-gray-400 text-sm mb-4">
        <div className="flex items-center gap-2">
          <FiCalendar className="text-red-500" />
          <span>{article.date}</span>
        </div>
        <div className="flex items-center gap-2">
          <FiUser className="text-red-500" />
          <span>{article.author}</span>
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-4 group-hover:text-red-400 transition-colors duration-300 leading-tight">
        {article.title}
      </h3>

      <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
        {article.description}
      </p>

      <div className="pt-6 border-t border-white/5 flex items-center justify-between">
        <button className="flex items-center gap-2 text-white font-semibold hover:text-red-500 transition-colors group/btn">
          Plus de détails
          <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
        </button>
        <div className="flex gap-2">
          <FiTag className="text-gray-500" />
        </div>
      </div>
    </div>

    {/* Hover Glow */}
    <div className="absolute -inset-px bg-gradient-to-br from-red-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
  </motion.div>
);

export default function ActualitesPage() {
  return (
    <div className="min-h-screen relative pt-24 pb-16 px-6">
      {/* Background */}
      <div className="fixed inset-0 z-[-1] animated-gradient-bg opacity-30" />
      <div className="fixed inset-0 z-[-1] particles-bg opacity-40" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6">
            NOS <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">ACTUALITÉS</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Suivez les derniers événements, innovations et partenariats stratégiques du CTIME.
          </p>
          <div className="h-1.5 w-32 bg-red-600 mx-auto rounded-full mt-8" />
        </motion.div>

        {/* Featured Card (Optional first big card) */}
        {/* For now, just the grid */}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <ArticleCard key={index} article={article} index={index} />
          ))}
        </div>

        {/* Newsletter / CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-12 rounded-[2.5rem] bg-gradient-to-r from-red-600/20 to-red-900/20 border border-red-500/20 backdrop-blur-xl text-center"
        >
          <h2 className="text-3xl font-black text-white mb-4">Restez informé</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Abonnez-vous à nos actualités pour recevoir les dernières nouvelles du pôle industriel directement dans votre boîte mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
            <input
              type="email"
              placeholder="votre@email.com"
              className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 flex-grow"
            />
            <button className="px-8 py-4 bg-red-600 text-white font-bold rounded-2xl hover:bg-red-700 transition-all shadow-lg hover:shadow-red-500/40 transform hover:scale-105 active:scale-95">
              S'inscrire
            </button>
          </div>
        </motion.div>
      </div>

      {/* Orbs */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-red-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}
