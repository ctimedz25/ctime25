'use client';

import { motion } from "framer-motion";
import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";

const ContactInfoItem = ({ icon: Icon, title, content, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ x: 5 }}
    className="flex items-start gap-5 p-6 rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-red-500/30 transition-all duration-300 group shadow-xl"
  >
    <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500/10 to-red-600/10 flex items-center justify-center group-hover:from-red-500 group-hover:to-red-600 transition-all duration-500">
      <Icon className="text-2xl text-red-500 group-hover:text-white transition-colors duration-500" />
    </div>
    <div className="flex flex-col">
      <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">{title}</h4>
      <p className="text-lg font-bold text-white leading-tight">{content}</p>
    </div>
  </motion.div>
);

export default function Cantact_One() {
  return (
    <div className="w-full flex flex-col gap-6 h-full justify-between">
      <div className="grid grid-cols-1 gap-6">
        <ContactInfoItem
          icon={FiPhone}
          title="Téléphone"
          content="0660 64 05 32"
          delay={0.3}
        />
        <ContactInfoItem
          icon={FiMail}
          title="Email"
          content="contact@ctime.dz"
          delay={0.4}
        />
        <ContactInfoItem
          icon={FiMapPin}
          title="Adresse"
          content="Zone Industrielle ENMTP – Ain Smara, Constantine"
          delay={0.5}
        />
        <ContactInfoItem
          icon={FiClock}
          title="Horaires"
          content="Dimanche - Jeudi: 08:00 - 16:30"
          delay={0.6}
        />
      </div>

      {/* Map Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="relative mt-2 p-3 rounded-[2.5rem] bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden group"
      >
        <div className="aspect-video w-full rounded-[2rem] overflow-hidden border border-white/5 group-hover:border-red-500/20 transition-colors duration-500">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3215.887071427181!2d6.509229274926323!3d36.290789896250764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12f17b410be45d25%3A0x13811453f5f719bf!2sCTIME!5e0!3m2!1sen!2sdz!4v1731311611023!5m2!1sen!2sdz"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localisation CTIME"
            className="filter grayscale contrast-125 opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
          />
        </div>

        {/* Map Label Overlay */}
        <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-white text-sm font-bold flex items-center gap-2">
            <FiMapPin className="text-red-500" /> Retrouvez-nous à Ain Smara
          </p>
        </div>
      </motion.div>
    </div>
  );
}
