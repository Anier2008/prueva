import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Brain, Gamepad, Code } from 'lucide-react';

const Home = () => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-black text-white p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h2
        className="text-5xl font-extrabold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
      >
        ¡Bienvenido a tiba!
      </motion.h2>
      <motion.p
        className="text-xl text-gray-300 mb-12 max-w-2xl text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        ¿Cansado de ser el eslabón más débil de la cadena de seguridad? ¡Aquí te convertimos en un eslabón de titanio!
        Aprende, juega y domina el arte de no ser hackeado.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl">
        <Link to="/learn">
          <motion.div
            className="bg-gray-800 rounded-2xl p-8 flex flex-col items-center text-center shadow-xl hover:shadow-blue-500/30 transition-all duration-300 border border-gray-700 hover:border-blue-500"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.7, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <Shield className="w-16 h-16 text-blue-400 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Aprende</h3>
            <p className="text-gray-400">Conceptos clave de ciberseguridad explicados para humanos.</p>
          </motion.div>
        </Link>

        <Link to="/quiz">
          <motion.div
            className="bg-gray-800 rounded-2xl p-8 flex flex-col items-center text-center shadow-xl hover:shadow-purple-500/30 transition-all duration-300 border border-gray-700 hover:border-purple-500"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.9, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <Brain className="w-16 h-16 text-purple-400 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Quiz</h3>
            <p className="text-gray-400">Pon a prueba tu cerebro con preguntas que te harán sentir inteligente.</p>
          </motion.div>
        </Link>

        <Link to="/games">
          <motion.div
            className="bg-gray-800 rounded-2xl p-8 flex flex-col items-center text-center shadow-xl hover:shadow-green-500/30 transition-all duration-300 border border-gray-700 hover:border-green-500"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.1, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <Gamepad className="w-16 h-16 text-green-400 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Juegos</h3>
            <p className="text-gray-400">Aprende jugando, porque la diversión también es una herramienta de seguridad.</p>
          </motion.div>
        </Link>

        <Link to="/exercises">
          <motion.div
            className="bg-gray-800 rounded-2xl p-8 flex flex-col items-center text-center shadow-xl hover:shadow-red-500/30 transition-all duration-300 border border-gray-700 hover:border-red-500"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.3, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <Code className="w-16 h-16 text-red-400 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Ejercicios</h3>
            <p className="text-gray-400">Aplica tus conocimientos en escenarios prácticos. ¡Sin riesgo de hackeo real!</p>
          </motion.div>
        </Link>
      </div>
    </motion.div>
  );
};

export default Home;