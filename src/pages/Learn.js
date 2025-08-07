import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Lightbulb, ShieldCheck, Lock, User, Globe } from 'lucide-react';

const Learn = () => {
  const sections = [
    {
      title: "Fundamentos de la Ciberseguridad",
      icon: <BookOpen className="w-10 h-10 text-blue-400" />,
      content: "Descubre qué es la ciberseguridad, por qué es importante y cómo te afecta en tu día a día. Aprenderás sobre los pilares de la seguridad: confidencialidad, integridad y disponibilidad. ¡No te duermas, que esto es más emocionante que ver crecer el pasto! Entender estos conceptos básicos te dará una base sólida para protegerte en el mundo digital. La ciberseguridad no es solo para expertos, es para todos."
    },
    {
      title: "Amenazas Comunes y Cómo Identificarlas",
      icon: <Lightbulb className="w-10 h-10 text-yellow-400" />,
      content: "Conoce a tus enemigos: phishing, malware, ransomware, ataques de fuerza bruta, ingeniería social y más. Entender cómo operan te ayudará a identificarlos y, lo más importante, a no caer en sus trampas. Aprenderás a reconocer las señales de alerta en correos, mensajes y sitios web. ¡No seas la próxima víctima de un correo sospechoso o una llamada engañosa!"
    },
    {
      title: "Mejores Prácticas para tu Día a Día",
      icon: <ShieldCheck className="w-10 h-10 text-green-400" />,
      content: "Contraseñas fuertes (¡no, '123456' no cuenta!), autenticación de dos factores, copias de seguridad, actualizaciones de software y navegación segura. Implementa estas prácticas y serás casi invencible. ¡Casi! Te daremos consejos prácticos y fáciles de aplicar para proteger tus dispositivos y tu información personal sin complicarte la vida."
    },
    {
      title: "Protegiendo tu Identidad Digital",
      icon: <User className="w-10 h-10 text-red-400" />,
      content: "Tu identidad en línea es tan valiosa como tu identidad física. Aprende a proteger tus datos personales, tu reputación en redes sociales y cómo manejar la información que compartes. Descubre los riesgos del robo de identidad y cómo actuar si te conviertes en víctima. ¡No dejes que tu vida digital se convierta en un circo para los ciberdelincuentes!"
    },
    {
      title: "Seguridad en Redes y Conexiones",
      icon: <Globe className="w-10 h-10 text-purple-400" />,
      content: "Desde tu Wi-Fi de casa hasta las redes públicas, cada conexión es un punto potencial de ataque. Entiende cómo funcionan las VPNs, por qué son importantes en redes públicas y cómo configurar tu router para una máxima seguridad. ¡No dejes la puerta abierta a los intrusos digitales!"
    },
    {
      title: "Cifrado y Privacidad de Datos",
      icon: <Lock className="w-10 h-10 text-teal-400" />,
      content: "El cifrado es tu mejor amigo para mantener tus datos privados. Aprende qué es, cómo funciona y por qué es fundamental para proteger tu información sensible, desde tus mensajes hasta tus archivos en la nube. ¡Haz que tus secretos sean indescifrables para los ojos curiosos!"
    }
  ];

  return (
    <motion.div
      className="container mx-auto px-4 py-12 min-h-[calc(100vh-160px)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h2
        className="text-4xl font-extrabold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600"
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
      >
        Aprende a Protegerte (¡Por fin!)
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sections.map((section, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center justify-center mb-6">
              {section.icon}
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">{section.title}</h3>
            <p className="text-gray-600 text-lg leading-relaxed">{section.content}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-16 text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.6 }}
      >
        <p className="text-xl text-gray-700 font-medium">
          "El conocimiento es poder, especialmente cuando se trata de evitar que te roben tus datos."
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Learn;