import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <motion.header
      className="bg-gradient-to-r from-blue-600 to-purple-700 text-white p-4 shadow-lg"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
    >
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <motion.img
            src="/logo.svg"
            alt="tiba Logo"
            className="h-10 w-10 filter invert"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.8 }}
          />
          <h1 className="text-3xl font-bold tracking-tight">tiba</h1>
        </Link>
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link to="/learn" className="text-lg font-medium hover:text-blue-200 transition-colors duration-300">
                Aprender
              </Link>
            </li>
            <li>
              <Link to="/quiz" className="text-lg font-medium hover:text-blue-200 transition-colors duration-300">
                Quiz
              </Link>
            </li>
            <li>
              <Link to="/games" className="text-lg font-medium hover:text-blue-200 transition-colors duration-300">
                Juegos
              </Link>
            </li>
            <li>
              <Link to="/exercises" className="text-lg font-medium hover:text-blue-200 transition-colors duration-300">
                Ejercicios
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;