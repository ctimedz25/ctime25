"use client";

import { motion } from "framer-motion";
import Seconde from "./Seconde";
import Done from "./Done";
import Laboc from "./Laboc";
import Actualites from "./Actualites";
import Reference from "./Reference";
import Mag from "./Mag";

const SectionWrapper = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    className="w-full"
  >
    {children}
  </motion.div>
);

export default function Couv() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden pt-10">
      {/* Hero Section */}
      <div className="w-full pb-10">
        <Seconde />
      </div>

      {/* Main Content Flow */}
      <div className="flex flex-col gap-24 py-10">

        {/* Magazine Highlights */}
        <SectionWrapper>
          <Mag />
        </SectionWrapper>

        {/* Videothèque Section */}
        <SectionWrapper>
          <Done />
        </SectionWrapper>

        {/* Laboratories & Formations */}
        <SectionWrapper>
          <Laboc />
        </SectionWrapper>

        {/* About Section */}
        <SectionWrapper>
          <Actualites />
        </SectionWrapper>

        {/* Clients & References */}
        <SectionWrapper>
          <Reference />
        </SectionWrapper>

      </div>

      {/* Extra spacing at the bottom before footer */}
      <div className="h-20" />
    </div>
  );
}
