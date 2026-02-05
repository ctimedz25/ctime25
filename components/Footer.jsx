"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaFacebookF, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import { FiMail, FiPhone, FiMapPin, FiExternalLink } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: FaFacebookF,
      href: "https://www.facebook.com/CtimeAlgerie/",
      label: "Facebook",
      color: "hover:bg-blue-600",
      hoverShadow: "hover:shadow-blue-500/30"
    },
    {
      icon: FaYoutube,
      href: "https://www.youtube.com/@ctimealgerie5011",
      label: "YouTube",
      color: "hover:bg-red-600",
      hoverShadow: "hover:shadow-red-500/30"
    },
    {
      icon: FaLinkedinIn,
      href: "https://www.linkedin.com/company/ctimedz",
      label: "LinkedIn",
      color: "hover:bg-blue-700",
      hoverShadow: "hover:shadow-blue-600/30"
    },
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-red-900/10 via-transparent to-transparent" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

            {/* Logo & Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <Link href="/" className="inline-block mb-6">
                <Image
                  src="/ctime.png"
                  alt="CTIME Logo"
                  width={80}
                  height={80}
                  className="object-contain"
                />
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Centre Technique Industriel des Industries Mécaniques et Transformatrices des Métaux.
                Excellence en métrologie et essais mécaniques.
              </p>

              {/* Social Icons */}
              <div className="flex gap-3">
                {socialLinks.map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center text-gray-400 transition-all duration-300 ${social.color} ${social.hoverShadow} hover:text-white hover:shadow-lg`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-red-500 to-transparent" />
                Contact
              </h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="mailto:contact@ctime.dz"
                    className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                      <FiMail className="w-4 h-4 text-red-400" />
                    </span>
                    <span>contact@ctime.dz</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:0660640532"
                    className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                      <FiPhone className="w-4 h-4 text-red-400" />
                    </span>
                    <span>0660 64 05 32</span>
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-red-500 to-transparent" />
                Adresse
              </h3>
              <div className="flex items-start gap-3 text-gray-400">
                <span className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FiMapPin className="w-4 h-4 text-red-400" />
                </span>
                <div>
                  <p>Zone Industrielle ENMTP</p>
                  <p>Ain Smara</p>
                  <p>Constantine, Algérie</p>
                </div>
              </div>
            </motion.div>

            {/* Useful Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-red-500 to-transparent" />
                Liens Utiles
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="https://www.industrie.gov.dz/fr/"
                    target="_blank"
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                  >
                    <FiExternalLink className="w-4 h-4 text-red-400 group-hover:translate-x-0.5 transition-transform" />
                    <span>Ministère de l'Industrie</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/labo1"
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                  >
                    <FiExternalLink className="w-4 h-4 text-red-400 group-hover:translate-x-0.5 transition-transform" />
                    <span>Nos Services</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                  >
                    <FiExternalLink className="w-4 h-4 text-red-400 group-hover:translate-x-0.5 transition-transform" />
                    <span>Contactez-nous</span>
                  </Link>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/ctime.png"
                  alt="CTIME"
                  width={32}
                  height={32}
                  className="object-contain opacity-60"
                />
                <p className="text-gray-500 text-sm">
                  © {currentYear} CTIME. Tous droits réservés.
                </p>
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-500">
                <Link href="/quality-policy" className="hover:text-white transition-colors">
                  Politique Qualité
                </Link>
                <span className="w-1 h-1 rounded-full bg-gray-600" />
                <Link href="/missions" className="hover:text-white transition-colors">
                  Missions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
