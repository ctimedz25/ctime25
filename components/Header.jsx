"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiMail, FiChevronDown, FiX, FiPhone, FiMapPin } from "react-icons/fi";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  let timeoutId = useRef(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (menu) => {
    clearTimeout(timeoutId.current);
    setOpenDropdown(menu);
  };

  const handleMouseLeave = () => {
    timeoutId.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 199);
  };

  const toggleSubmenu = (menu) => {
    setOpenMobileSubmenu(openMobileSubmenu === menu ? null : menu);
  };

  const dropdownVariants = {
    hidden: { 
      opacity: 0, 
      y: -10,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    },
    exit: { 
      opacity: 0, 
      y: -10,
      scale: 0.95,
      transition: { duration: 0.15 }
    }
  };

  return (
    <>
      {/* Top Header - Premium Gradient */}
      <header className={`relative overflow-hidden transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-3'
      }`}>
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between px-6 text-white text-sm max-w-7xl mx-auto">
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-medium text-center md:text-left tracking-wide"
          >
            Centre Technique Industriel des{" "}
            <span className="bg-gradient-to-r from-red-400 to-red-500 bg-clip-text text-transparent font-bold">
              Industries Mécaniques et Transformatrices des Métaux
            </span>
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col md:flex-row items-center gap-4 md:gap-6 mt-2 md:mt-0"
          >
            <a href="tel:0660640532" className="flex items-center gap-2 hover:text-red-400 transition-colors group">
              <span className="p-1.5 rounded-full bg-white/10 group-hover:bg-red-500/20 transition-colors">
                <FiPhone className="w-3.5 h-3.5" />
              </span>
              <span className="font-medium">0660 64 05 32</span>
            </a>
            <a href="mailto:contact@ctime.dz" className="flex items-center gap-2 hover:text-red-400 transition-colors group">
              <span className="p-1.5 rounded-full bg-white/10 group-hover:bg-red-500/20 transition-colors">
                <FiMail className="w-3.5 h-3.5" />
              </span>
              <span className="font-medium">contact@ctime.dz</span>
            </a>
          </motion.div>
        </div>
      </header>

      {/* Main Navbar - Glassmorphism */}
      <nav className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-black/5' 
          : 'bg-white/90 backdrop-blur-lg'
      }`}>
        <div className="max-w-7xl flex items-center justify-between mx-auto px-6 py-3">
          {/* Logo with hover effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex-shrink-0"
          >
            <Link href="/" className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-xl opacity-0 group-hover:opacity-100 blur-lg transition-all duration-500" />
              <Image 
                src="/logo.png" 
                alt="CTIME Logo" 
                width={120} 
                height={50} 
                className="relative transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex flex-grow justify-center items-center gap-2">
            {[
              { 
                key: "accueil", 
                label: "Accueil",
                items: [
                  { href: "/missions", label: "Missions et visions" },
                  { href: "/quality-policy", label: "Politique Qualité" }
                ]
              },
              { 
                key: "services", 
                label: "Services",
                items: [
                  { href: "/etalo", label: "Étalonnage Dimensionnel" },
                  { href: "/services/labo2", label: "Essais Mécaniques" },
                  { href: "/services/labo1", label: "Métrologie Dimensionnelle" },
                  { href: "/Retro", label: "Rétroconception" },
                  { href: "/blog", label: "Programmes de Formation" }
                ]
              },
              { 
                key: "actualites", 
                label: "Actualités",
                items: [
                  { href: "/Actualites", label: "Événements" }
                ]
              }
            ].map((menu) => (
              <div
                key={menu.key}
                className="relative"
                onMouseEnter={() => handleMouseEnter(menu.key)}
                onMouseLeave={handleMouseLeave}
              >
                <button className="group flex items-center gap-1 px-4 py-2.5 text-gray-700 font-semibold rounded-xl transition-all duration-300 hover:text-red-600 hover:bg-red-50">
                  <span>{menu.label}</span>
                  <FiChevronDown className={`w-4 h-4 transition-transform duration-300 ${
                    openDropdown === menu.key ? 'rotate-180' : ''
                  }`} />
                </button>

                {/* Dropdown with Animation */}
                <AnimatePresence>
                  {openDropdown === menu.key && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute left-0 top-full pt-2 z-50"
                    >
                      <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/10 border border-gray-100 overflow-hidden min-w-[240px]">
                        <div className="p-2">
                          {menu.items.map((item, idx) => (
                            <Link
                              key={idx}
                              href={item.href}
                              className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-gradient-to-r hover:from-red-50 hover:to-transparent rounded-xl transition-all duration-200 group"
                            >
                              <span className="w-2 h-2 rounded-full bg-gray-300 group-hover:bg-red-500 transition-colors" />
                              <span className="font-medium">{item.label}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            <Link href="/cart">
              <button className="px-4 py-2.5 text-gray-700 font-semibold rounded-xl transition-all duration-300 hover:text-red-600 hover:bg-red-50">
                À Propos de Nous
              </button>
            </Link>

            <Link href="/Magazine">
              <button className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg shadow-red-500/25 hover:shadow-red-500/40 hover:scale-105">
                Magazine
              </button>
            </Link>

            <Link href="/iso286">
              <motion.button
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(229, 57, 53, 0.3)",
                    "0 0 40px rgba(229, 57, 53, 0.5)",
                    "0 0 20px rgba(229, 57, 53, 0.3)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-6 py-2.5 font-bold text-white rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-red-600 overflow-hidden group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative">⚡ Outils</span>
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
          >
            {mobileMenuOpen ? (
              <FiX className="text-2xl" />
            ) : (
              <FiMenu className="text-2xl" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1">
                {/* Accueil */}
                <div>
                  <button
                    onClick={() => toggleSubmenu("accueil")}
                    className="w-full flex justify-between items-center px-4 py-3 text-gray-700 hover:bg-red-50 rounded-xl font-semibold transition-colors"
                  >
                    <span>Accueil</span>
                    <FiChevronDown className={`transition-transform duration-300 ${
                      openMobileSubmenu === "accueil" ? "rotate-180" : ""
                    }`} />
                  </button>
                  <AnimatePresence>
                    {openMobileSubmenu === "accueil" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="pl-4 overflow-hidden"
                      >
                        <Link href="/missions" className="block px-4 py-2.5 text-gray-600 hover:text-red-600 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                          Missions et visions
                        </Link>
                        <Link href="/quality-policy" className="block px-4 py-2.5 text-gray-600 hover:text-red-600 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                          Politique Qualité
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Services */}
                <div>
                  <button
                    onClick={() => toggleSubmenu("services")}
                    className="w-full flex justify-between items-center px-4 py-3 text-gray-700 hover:bg-red-50 rounded-xl font-semibold transition-colors"
                  >
                    <span>Services</span>
                    <FiChevronDown className={`transition-transform duration-300 ${
                      openMobileSubmenu === "services" ? "rotate-180" : ""
                    }`} />
                  </button>
                  <AnimatePresence>
                    {openMobileSubmenu === "services" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="pl-4 overflow-hidden"
                      >
                        <Link href="/etalo" className="block px-4 py-2.5 text-gray-600 hover:text-red-600 rounded-lg" onClick={() => setMobileMenuOpen(false)}>Étalonnage Dimensionnel</Link>
                        <Link href="/services/labo2" className="block px-4 py-2.5 text-gray-600 hover:text-red-600 rounded-lg" onClick={() => setMobileMenuOpen(false)}>Essais Mécaniques</Link>
                        <Link href="/services/labo1" className="block px-4 py-2.5 text-gray-600 hover:text-red-600 rounded-lg" onClick={() => setMobileMenuOpen(false)}>Métrologie Dimensionnelle</Link>
                        <Link href="/Retro" className="block px-4 py-2.5 text-gray-600 hover:text-red-600 rounded-lg" onClick={() => setMobileMenuOpen(false)}>Rétroconception</Link>
                        <Link href="/blog" className="block px-4 py-2.5 text-gray-600 hover:text-red-600 rounded-lg" onClick={() => setMobileMenuOpen(false)}>Programmes de Formation</Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Actualités */}
                <div>
                  <button
                    onClick={() => toggleSubmenu("actualites")}
                    className="w-full flex justify-between items-center px-4 py-3 text-gray-700 hover:bg-red-50 rounded-xl font-semibold transition-colors"
                  >
                    <span>Actualités</span>
                    <FiChevronDown className={`transition-transform duration-300 ${
                      openMobileSubmenu === "actualites" ? "rotate-180" : ""
                    }`} />
                  </button>
                  <AnimatePresence>
                    {openMobileSubmenu === "actualites" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="pl-4 overflow-hidden"
                      >
                        <Link href="/Actualites" className="block px-4 py-2.5 text-gray-600 hover:text-red-600 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                          Événements
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Direct Links */}
                <Link href="/cart" className="block px-4 py-3 text-gray-700 hover:bg-red-50 rounded-xl font-semibold" onClick={() => setMobileMenuOpen(false)}>
                  À Propos de Nous
                </Link>
                
                <Link href="/Magazine" className="block px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl font-bold" onClick={() => setMobileMenuOpen(false)}>
                  📖 Magazine
                </Link>
                
                <Link href="/iso286" className="block px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-bold text-center mt-2" onClick={() => setMobileMenuOpen(false)}>
                  ⚡ Outils
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Floating Contact Button */}
      <Link href="/contact">
        <motion.button
          className="fixed bottom-6 right-6 z-[9999] p-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl shadow-2xl shadow-red-500/30 group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
          <FiMail className="relative text-2xl" />
          
          {/* Ripple effect */}
          <span className="absolute inset-0 rounded-2xl animate-ping bg-red-500/30" style={{ animationDuration: '2s' }} />
        </motion.button>
      </Link>
    </>
  );
}
