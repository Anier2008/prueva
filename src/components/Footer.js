import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      className="bg-gray-800 text-white p-6 mt-12 shadow-inner"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.5 }}
    >
      <div className="container mx-auto text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} tiba. Desarrollado con sarcasmo y mucho código por tu IA favorita.
        </p>
        <p className="text-xs mt-2 text-gray-400">
          "La ciberseguridad es como un paraguas: inútil si no lo abres antes de que llueva."
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;