'use client';
import { motion } from "framer-motion";
import { CheckCircle, Sparkles, Target, Zap } from "lucide-react";

export default function Actualites() {
  const equipment = [
    "MMT de haute précision",
    "Machine d'essais 600 KN avec four (1200°C)",
    "Bras de mesure 7 axes avec scanner",
    "Duromètre (HB, HV et HRC)",
    "Laser tracker",
    "Pendule de Charpy",
    "Interféromètre laser",
    "Machine de fatigue",
    "Bancs d'étalonnage d'ESM",
    "Machine universelle 5 KN",
  ];

  const services = [
    "Des mesures exigeantes",
    "Des essais mécaniques de précision"
  ];

  const values = [
    { icon: Target, label: "Qualité", color: "from-blue-500 to-cyan-500" },
    { icon: Zap, label: "Réactivité", color: "from-amber-500 to-orange-500" },
    { icon: Sparkles, label: "Innovation", color: "from-purple-500 to-pink-500" },
  ];

  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-500/5 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="relative max-w-5xl mx-auto"
      >
        {/* Glass Card Container */}
        <div className="relative p-8 md:p-12 lg:p-16 rounded-[2rem] bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">

          {/* Decorative corner accents */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-red-500/20 to-transparent" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-blue-500/20 to-transparent" />

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              À Propos de{" "}
              <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                Nous
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-red-600 mx-auto rounded-full" />
          </motion.div>

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center mb-12 max-w-3xl mx-auto"
          >
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              <span className="font-bold text-white">CTIME</span> est une entreprise spécialisée dans la{" "}
              <span className="font-semibold text-red-400">métrologie de haute précision</span> et les{" "}
              <span className="font-semibold text-red-400">essais mécaniques.</span>
            </p>
            <p className="mt-4 text-gray-400">
              Forts de notre expertise et d'une technologie de pointe, nous utilisons des équipements
              de dernière génération pour garantir des prestations de qualité.
            </p>
          </motion.div>

          {/* Equipment Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="text-xl md:text-2xl font-bold text-white text-center mb-8 flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-gradient-to-r from-transparent to-red-500" />
              Nos équipements avancés
              <span className="w-8 h-px bg-gradient-to-l from-transparent to-red-500" />
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
              {equipment.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-green-500/30 transition-all duration-300 group"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center group-hover:from-green-500/30 group-hover:to-emerald-500/30 transition-colors">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  </div>
                  <span className="text-gray-300 text-sm md:text-base">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Values Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-center text-gray-300 text-lg mb-8">
              Notre engagement envers la <span className="font-semibold text-white">qualité</span>,{" "}
              la <span className="font-semibold text-white">réactivité</span> et{" "}
              l'<span className="font-semibold text-white">innovation</span> nous permet d'offrir
              des services fiables et performants.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className={`flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r ${value.color} bg-opacity-10 border border-white/10`}
                  style={{
                    background: `linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)`
                  }}
                >
                  <value.icon className={`w-5 h-5`} style={{ color: value.color.includes('blue') ? '#60A5FA' : value.color.includes('amber') ? '#FBBF24' : '#A78BFA' }} />
                  <span className="text-white font-semibold">{value.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Services Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6">
              Nos services
            </h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03 }}
                  className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300"
                >
                  <CheckCircle className="w-5 h-5 text-blue-400" />
                  <span className="text-gray-200 font-medium">{service}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
