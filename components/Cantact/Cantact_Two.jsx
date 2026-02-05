'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiPaperclip, FiCheckCircle } from "react-icons/fi";

export default function Cantact_Two() {
  const [values, setValues] = useState({
    firstname: '',
    lastname: '',
    email: '',
    message: '',
    number: '',
  });
  const [attachment, setAttachment] = useState(null);
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/sendEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ values, attachment }),
      });

      if (response.ok) {
        setAttachment(null);
        setValues({
          firstname: '',
          lastname: '',
          email: '',
          message: '',
          number: '',
        });
        setStatus('success');
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setStatus('error');
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const fileData = event.target.result.split(',')[1];
        setAttachment({ name: file.name, type: file.type, data: fileData });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleValues = (e) => {
    setValues(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleNumber = (e) => {
    if (!isNaN(Number(e.target.value))) {
      setValues(prev => ({ ...prev, number: e.target.value }));
    }
  };

  const inputClasses = "w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all duration-300 backdrop-blur-sm";
  const labelClasses = "block text-sm font-semibold text-gray-400 mb-2 ml-1";

  return (
    <div className="w-full flex justify-center items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full relative group"
      >
        {/* Glow behind form */}
        <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <form
          className="relative w-full p-8 md:p-10 bg-white/[0.03] backdrop-blur-xl rounded-[2rem] border border-white/10 shadow-2xl flex flex-col gap-6"
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className={labelClasses}>Prénom</label>
              <input
                type="text"
                name="firstname"
                className={inputClasses}
                placeholder="Votre prénom"
                value={values.firstname}
                onChange={handleValues}
                required
              />
            </div>
            <div className="space-y-1">
              <label className={labelClasses}>Nom</label>
              <input
                type="text"
                name="lastname"
                className={inputClasses}
                placeholder="Votre nom"
                value={values.lastname}
                onChange={handleValues}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className={labelClasses}>Email</label>
              <input
                type="email"
                name="email"
                className={inputClasses}
                placeholder="votre@email.com"
                value={values.email}
                onChange={handleValues}
                required
              />
            </div>
            <div className="space-y-1">
              <label className={labelClasses}>Téléphone</label>
              <input
                type="text"
                name="number"
                className={inputClasses}
                placeholder="Votre numéro"
                value={values.number}
                onChange={handleNumber}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className={labelClasses}>Message</label>
            <textarea
              name="message"
              className={`${inputClasses} min-h-[150px] resize-none`}
              placeholder="Comment pouvons-nous vous aider ?"
              value={values.message}
              onChange={handleValues}
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="relative w-full sm:w-auto">
              <input type="file" id="contact-file" onChange={handleFileChange} className="hidden" />
              <label
                htmlFor="contact-file"
                className="flex items-center gap-3 cursor-pointer px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 w-full sm:w-fit"
              >
                <FiPaperclip className="text-xl" />
                <span className="text-sm font-medium">
                  {attachment ? attachment.name : "Joindre un fichier"}
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className={`relative px-10 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all duration-300 w-full sm:w-fit overflow-hidden
                ${status === 'success' ? 'bg-green-500 text-white' : 'bg-gradient-to-r from-red-600 to-red-500 text-white hover:shadow-lg hover:shadow-red-500/40 hover:scale-105 active:scale-95'}
                ${status === 'loading' ? 'opacity-70 cursor-not-allowed' : ''}
              `}
            >
              {status === 'loading' && <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {status === 'success' ? (
                <>
                  <FiCheckCircle className="text-xl" /> Envoyé !
                </>
              ) : (
                <>
                  <FiSend className="text-xl" /> Envoyer
                </>
              )}
            </button>
          </div>

          {status === 'error' && (
            <p className="text-red-400 text-sm text-center mt-2">
              Une erreur est survenue. Veuillez réessayer plus tard.
            </p>
          )}
        </form>
      </motion.div>
    </div>
  );
}
