"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  FiSettings,
  FiCheckCircle,
  FiTarget,
  FiBox,
  FiArrowRight,
  FiActivity
} from "react-icons/fi";

const services = [
  {
    title: "Cales étalons (0,1 … 100 mm)",
    category: "Référence",
    Capacite: [
      "Détermination de la longueur centrale (ISO 3650)",
      "Vérification de la variation de longueur",
      "Démagnétisation et expertise de surface"
    ],
    images: ["/19.jpg", "/20.jpg"],
  },
  {
    title: "Pieds à coulisse",
    category: "Dimensionnel",
    Capacite: [
      "Range: 0 - 150 mm / 300 mm",
      "Range: 0 - 500 mm / 1000 mm",
      "Grande capacité: jusqu'à 2000 mm"
    ],
    images: ["/12.jpg"],
  },
  {
    title: "Micromètres d'extérieur",
    category: "Précision",
    Capacite: [
      "Standards: 0 - 25 mm / 100 mm",
      "Grands diamètres: jusqu'à 1500 mm",
      "Mesure de haute précision"
    ],
    images: ["/4.jpg", "/5.jpg"],
  },
  {
    title: "Comparateurs & Palpeurs",
    category: "Indicateurs",
    Capacite: [
      "Comparateurs: 0 - 13 mm / > 13 mm",
      "Palpeurs orientables (Puppitast)",
      "Conformité DIN 878 / DIN 2270"
    ],
    images: ["/7.png", "/15.jpg"],
  },
  {
    title: "Bagues & Tampons Lisses",
    category: "Calibres",
    Capacite: [
      "Diamètres jusqu'à 250 mm",
      "Contrôle de cylindricité et circularité",
      "Vérification GO / NO GO"
    ],
    images: ["/21.jpg", "/28.jpg"],
  },
  {
    title: "Calibres de Filetage",
    category: "Filetage",
    Capacite: [
      "Bagues et tampons filetés cylindriques",
      "Contrôle du diamètre sur flancs",
      "Diamètres jusqu'à 200 mm"
    ],
    images: ["/40.jpg", "/38.png"],
  },
];

const ServiceCard = ({ service, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="group relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden hover:border-red-500/30 transition-all duration-500 shadow-2xl"
  >
    <div className="flex flex-col lg:flex-row items-stretch">
      {/* Images Section */}
      <div className="lg:w-2/5 relative min-h-[250px] bg-black/20 p-6 flex flex-col gap-4 justify-center items-center">
        {service.images.map((img, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05, rotate: idx === 0 ? -2 : 2 }}
            className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg border border-white/5"
          >
            <img src={img} alt={service.title} className="w-full h-full object-contain bg-white/5" />
          </motion.div>
        ))}
        {/* Glow behind images */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Info Section */}
      <div className="lg:w-3/5 p-10 flex flex-col">
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full bg-red-600/20 text-red-400 text-xs font-bold tracking-widest uppercase border border-red-500/20">
            {service.category}
          </span>
        </div>

        <h3 className="text-2xl font-black text-white mb-6 group-hover:text-red-400 transition-colors duration-300">
          {service.title}
        </h3>

        <div className="space-y-4 mb-8">
          <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Capacités & Prestations</h4>
          <ul className="space-y-3">
            {service.Capacite.map((cap, idx) => (
              <li key={idx} className="flex items-start gap-3 group/item">
                <FiCheckCircle className="text-red-500 mt-1 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                <span className="text-gray-300">{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-6 border-t border-white/5">
          <button className="flex items-center gap-2 text-white/50 text-sm font-bold hover:text-white transition-colors group/btn">
            VOIR LES DÉTAILS TECHNIQUES <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  </motion.div>
);

export default function EtalonnagePage() {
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
          className="relative mb-20 w-full h-[350px] md:h-[450px] rounded-[3rem] overflow-hidden shadow-2xl"
        >
          <img
            src="/59b74429-e2a7-4281-85af-9eed1f43f74d-imageonline.co-merged.png"
            alt="Étalonnage CTIME"
            className="w-full h-full object-cover transform scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-10 md:p-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-3 mb-4"
            >
              <FiSettings className="text-red-500 text-2xl animate-spin-slow" />
              <span className="text-red-400 font-bold tracking-widest uppercase">Pôle de Métrologie Dimensionnelle</span>
            </motion.div>
            <h1 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-none mb-6">
              SERVICE D'ÉTALONNAGE
            </h1>
            <p className="text-gray-200 text-lg max-w-2xl leading-relaxed">
              Nous garantissons la précision de vos instruments de mesure grâce à nos bancs d'étalonnage de dernière génération et au respect strict des normes internationales.
            </p>
          </div>
        </motion.div>

        {/* Introduction Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-white/[0.03] backdrop-blur-xl rounded-[2.5rem] border border-white/10 shadow-2xl"
          >
            <FiTarget className="text-red-500 text-4xl mb-6" />
            <h2 className="text-2xl font-black text-white mb-4">Notre Expertise</h2>
            <p className="text-gray-400 leading-relaxed">
              Le service d'étalonnage du CTIME s'appuie sur une expérience reconnue et des procédures rigoureuses pour assurer la traçabilité de vos mesures vers les étalons nationaux.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-gradient-to-br from-red-600/10 to-red-900/10 backdrop-blur-xl rounded-[2.5rem] border border-red-500/20 shadow-2xl"
          >
            <FiActivity className="text-red-400 text-4xl mb-6" />
            <h2 className="text-2xl font-black text-white mb-4">Traçabilité</h2>
            <p className="text-red-100/60 leading-relaxed">
              Chaque intervention fait l'objet d'un procès-verbal ou certificat d'étalonnage détaillé, incluant les incertitudes de mesure selon les standards ISO.
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="flex flex-col gap-10 mb-24">
          <h2 className="text-3xl font-black text-white ml-4 flex items-center gap-4">
            <span className="w-12 h-px bg-red-600" /> NOS PRESTATIONS
          </h2>
          <div className="grid grid-cols-1 gap-12">
            {services.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-12 rounded-[3rem] bg-white/[0.02] border border-white/5 backdrop-blur-xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-12 opacity-5">
            <FiBox size={300} className="text-white" />
          </div>
          <h2 className="text-3xl font-black text-white mb-10 text-center">Processus d'Intervention</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", label: "Réception & Inventaire" },
              { step: "02", label: "Étalonnage en labo" },
              { step: "03", label: "Tests & Ajustements" },
              { step: "04", label: "Certification Finale" }
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-3xl bg-red-600/20 flex items-center justify-center text-2xl font-black text-red-500 mb-4 border border-red-500/20 group-hover:scale-110 transition-transform decoration-500">
                  {s.step}
                </div>
                <p className="text-white font-bold">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Decorative gradient orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}
