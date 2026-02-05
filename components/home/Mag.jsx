"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Eye, BookOpen, Globe } from "lucide-react";

const EtalonnagePage = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "//static.anyflip.com/plugin/LightBox/js/anyflip-light-box-api-min.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const magazines = [
    {
      id: "french",
      title: "Édition Française",
      image: "/fr.jpg",
      href: "https://online.anyflip.com/gmcxh/uyyy/index.html",
      flag: "🇫🇷",
      color: "from-blue-500 to-blue-700",
    },
    {
      id: "english",
      title: "English Edition",
      image: "/eng.png",
      href: "https://online.anyflip.com/gmcxh/lexc/index.html",
      flag: "🇬🇧",
      color: "from-red-500 to-red-700",
    },
  ];

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-conic from-red-500/10 via-transparent to-red-500/10 rounded-full blur-[80px]"
        />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500/20 mb-8"
          >
            <BookOpen className="w-4 h-4 text-red-400" />
            <span className="text-red-300 font-medium text-sm">Magazine Officiel</span>
          </motion.div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent">
              CTIME
            </span>{" "}
            <span className="text-white italic font-light">for</span>{" "}
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent">
              Metal
            </span>{" "}
            <span className="text-white">&</span>{" "}
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent">
              Mechanics
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Découvrez notre magazine présentant les dernières innovations, projets et expertises du CTIME
          </p>
        </motion.div>

        {/* Magazine Cards */}
        <div className="flex flex-wrap justify-center gap-10 lg:gap-16">
          {magazines.map((magazine, index) => (
            <motion.div
              key={magazine.id}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Floating indicator */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                  <Eye className="w-4 h-4 text-red-400" />
                  <span className="text-white text-sm font-medium">Cliquez pour lire</span>
                </div>
              </motion.div>

              {/* Card Container */}
              <a
                data-rel="fh5-light-box-demo"
                data-width="700"
                data-height="425"
                data-title={magazine.title}
                data-href={magazine.href}
                href={magazine.href}
                className="block relative"
              >
                <motion.div
                  whileHover={{ scale: 1.03, y: -8, rotateY: 5 }}
                  transition={{ duration: 0.4 }}
                  className="relative"
                  style={{ perspective: "1000px" }}
                >
                  {/* Glow effect */}
                  <div className={`absolute -inset-4 bg-gradient-to-r ${magazine.color} rounded-3xl opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500`} />

                  {/* Card */}
                  <div className="relative overflow-hidden rounded-2xl border-2 border-white/10 group-hover:border-white/30 transition-colors duration-300 shadow-2xl">
                    {/* Magazine Image */}
                    <div className="relative w-[320px] md:w-[380px] aspect-[3/4] overflow-hidden">
                      <img
                        src={magazine.image}
                        alt={magazine.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

                      {/* Flag badge */}
                      <div className="absolute top-4 right-4 text-3xl filter drop-shadow-lg">
                        {magazine.flag}
                      </div>

                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                      {/* View button overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className={`px-6 py-3 rounded-full bg-gradient-to-r ${magazine.color} text-white font-semibold shadow-xl flex items-center gap-2`}>
                          <Globe className="w-5 h-5" />
                          <span>Feuilleter</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Title below card */}
                  <div className="mt-6 text-center">
                    <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors duration-300">
                      {magazine.title}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">Magazine interactif</p>
                  </div>
                </motion.div>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 flex items-center justify-center gap-4"
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-red-500/50" />
          <BookOpen className="w-6 h-6 text-red-500/50" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-red-500/50" />
        </motion.div>
      </div>
    </section>
  );
};

export default EtalonnagePage;
