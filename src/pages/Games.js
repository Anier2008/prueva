import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, RefreshCw, Lightbulb, Gamepad } from 'lucide-react';

const allTrueFalseQuestions = [
  {
    question: "Es seguro hacer clic en enlaces de correos electrónicos de remitentes desconocidos si el asunto parece interesante.",
    answer: false,
    explanation: "¡Falso! Los enlaces de remitentes desconocidos son la puerta de entrada a ataques de phishing y malware. ¡No seas curioso, sé seguro!"
  },
  {
    question: "Usar la misma contraseña para todas tus cuentas es una buena práctica para recordarlas fácilmente.",
    answer: false,
    explanation: "¡Falso! Si una de tus cuentas es comprometida, todas tus demás cuentas estarán en riesgo. ¡Usa contraseñas únicas y un gestor de contraseñas!"
  },
  {
    question: "La autenticación de dos factores (2FA) añade una capa extra de seguridad a tus cuentas.",
    answer: true,
    explanation: "¡Verdadero! El 2FA requiere una segunda verificación (como un código de tu teléfono) además de tu contraseña, haciendo mucho más difícil el acceso no autorizado."
  },
  {
    question: "Es seguro conectarse a cualquier red Wi-Fi pública sin usar una VPN.",
    answer: false,
    explanation: "¡Falso! Las redes Wi-Fi públicas suelen ser inseguras y tus datos pueden ser interceptados fácilmente. ¡Usa una VPN para proteger tu información!"
  },
  {
    question: "Un antivirus es suficiente para protegerte de todas las amenazas cibernéticas.",
    answer: false,
    explanation: "¡Falso! Un antivirus es una herramienta esencial, pero no es una solución mágica. Necesitas una combinación de buenas prácticas, actualizaciones y otras herramientas de seguridad."
  },
  {
    question: "Debes compartir tu contraseña con amigos o familiares de confianza para que puedan ayudarte si la olvidas.",
    answer: false,
    explanation: "¡Falso! Nunca compartas tus contraseñas con nadie. Si alguien necesita acceder a una cuenta, usa métodos seguros como compartir contraseñas a través de un gestor."
  },
  {
    question: "Las actualizaciones de software a menudo incluyen parches de seguridad importantes.",
    answer: true,
    explanation: "¡Verdadero! Las actualizaciones no solo añaden nuevas funciones, sino que también corrigen vulnerabilidades que los atacantes podrían explotar. ¡Actualiza siempre!"
  },
  {
    question: "El 'phishing' es un tipo de ataque que busca engañarte para que reveles información sensible.",
    answer: true,
    explanation: "¡Verdadero! El phishing utiliza correos electrónicos, mensajes o sitios web falsos para hacerse pasar por entidades legítimas y robar tus datos."
  },
  {
    question: "No es necesario hacer copias de seguridad de tus archivos si usas un buen antivirus.",
    answer: false,
    explanation: "¡Falso! Un antivirus protege contra malware, pero no contra fallos de hardware, robos o ransomware. Las copias de seguridad son tu última línea de defensa."
  },
  {
    question: "Un 'firewall' ayuda a proteger tu red controlando el tráfico de entrada y salida.",
    answer: true,
    explanation: "¡Verdadero! Un firewall actúa como una barrera entre tu red y el exterior, bloqueando el tráfico no autorizado y protegiéndote de ataques."
  },
  {
    question: "Es seguro descargar software de sitios web no oficiales o de fuentes desconocidas.",
    answer: false,
    explanation: "¡Falso! Descargar software de fuentes no confiables es una de las formas más comunes de infectar tu dispositivo con malware. ¡Usa siempre sitios oficiales!"
  },
  {
    question: "Las contraseñas cortas y simples son más fáciles de recordar y, por lo tanto, más seguras.",
    answer: false,
    explanation: "¡Falso! Las contraseñas cortas y simples son extremadamente fáciles de adivinar o 'crackear' con ataques de fuerza bruta. ¡Hazlas largas y complejas!"
  },
  {
    question: "Si un sitio web tiene 'HTTPS' en su dirección, significa que la conexión es segura y encriptada.",
    answer: true,
    explanation: "¡Verdadero! La 'S' en HTTPS significa 'Secure'. Indica que la comunicación entre tu navegador y el sitio web está cifrada, protegiendo tus datos."
  },
  {
    question: "Los ataques de 'ingeniería social' se basan en la manipulación psicológica de las personas.",
    answer: true,
    explanation: "¡Verdadero! La ingeniería social explota la confianza y la ingenuidad humana para obtener información o acceso, sin necesidad de habilidades técnicas avanzadas."
  },
  {
    question: "No hay riesgo en hacer clic en anuncios emergentes (pop-ups) si parecen interesantes.",
    answer: false,
    explanation: "¡Falso! Muchos anuncios emergentes son 'malvertising' y pueden llevarte a sitios maliciosos o descargar malware automáticamente. ¡Evita hacer clic en ellos!"
  },
  {
    question: "Un 'ransomware' es un tipo de malware que encripta tus archivos y pide un rescate.",
    answer: true,
    explanation: "¡Verdadero! El ransomware secuestra tus datos y te exige un pago (generalmente en criptomonedas) para devolverte el acceso. ¡Las copias de seguridad son tu mejor defensa!"
  },
  {
    question: "Es buena idea usar la misma pregunta de seguridad (ej. '¿Cuál es el nombre de tu primera mascota?') para varias cuentas.",
    answer: false,
    explanation: "¡Falso! Si alguien adivina la respuesta a una de tus preguntas de seguridad, podría acceder a todas tus cuentas que usen la misma. ¡Sé creativo y único!"
  },
  {
    question: "Los 'gusanos' (worms) son un tipo de malware que se propaga automáticamente por las redes.",
    answer: true,
    explanation: "¡Verdadero! Los gusanos son autónomos y pueden replicarse y propagarse sin intervención del usuario, infectando múltiples dispositivos en una red."
  },
  {
    question: "Si recibes un correo electrónico de un amigo con un archivo adjunto inesperado, siempre debes abrirlo.",
    answer: false,
    explanation: "¡Falso! Podría ser que la cuenta de tu amigo haya sido comprometida. Siempre verifica con tu amigo por otro medio (teléfono, mensaje) antes de abrir archivos adjuntos sospechosos."
  },
  {
    question: "El 'smishing' es un ataque de phishing que se realiza a través de mensajes de texto (SMS).",
    answer: true,
    explanation: "¡Verdadero! El smishing es el phishing móvil. Te envían un SMS con un enlace malicioso o una solicitud de información. ¡No confíes en mensajes de números desconocidos!"
  },
  {
    question: "Un 'keylogger' es un software que registra las pulsaciones de teclado para robar información.",
    answer: true,
    explanation: "¡Verdadero! Los keyloggers son muy peligrosos porque pueden capturar tus contraseñas, números de tarjeta de crédito y cualquier otra cosa que escribas."
  },
  {
    question: "No es necesario preocuparse por la ciberseguridad si solo usas tu dispositivo para redes sociales y ver videos.",
    answer: false,
    explanation: "¡Falso! Incluso si solo usas tu dispositivo para ocio, tus cuentas de redes sociales y tu información personal son valiosas para los atacantes. ¡Todos somos un objetivo!"
  },
  {
    question: "El 'pharming' redirige a los usuarios a sitios web falsos, incluso si escriben la dirección correcta.",
    answer: true,
    explanation: "¡Verdadero! El pharming manipula la resolución de nombres de dominio para que, aunque escribas la URL correcta, seas enviado a un sitio fraudulento."
  },
  {
    question: "Es seguro usar la función 'recordar contraseña' en navegadores web para todas tus cuentas.",
    answer: false,
    explanation: "¡Falso! Aunque es cómodo, si alguien obtiene acceso a tu dispositivo, podría acceder fácilmente a todas tus cuentas guardadas. Es mejor usar un gestor de contraseñas seguro."
  },
  {
    question: "Un 'troyano' es un tipo de malware que se disfraza de software legítimo.",
    answer: true,
    explanation: "¡Verdadero! Al igual que el caballo de Troya, un troyano parece inofensivo y útil, pero esconde intenciones maliciosas en su interior."
  },
  {
    question: "La 'ingeniería inversa' es una técnica usada por los hackers para crear nuevos virus.",
    answer: false,
    explanation: "¡Falso! Aunque puede ser usada por hackers maliciosos, la ingeniería inversa es una técnica legítima usada por expertos en seguridad para analizar software y encontrar vulnerabilidades."
  },
  {
    question: "Los 'zero-day exploits' son vulnerabilidades que se explotan antes de que el desarrollador tenga un parche.",
    answer: true,
    explanation: "¡Verdadero! Son extremadamente peligrosos porque no hay una defensa conocida en el momento del ataque, lo que los hace muy valiosos para los atacantes."
  },
  {
    question: "Un 'botnet' es una red de computadoras infectadas controladas por un atacante.",
    answer: true,
    explanation: "¡Verdadero! Tu computadora podría ser parte de un botnet sin que lo sepas, siendo usada para enviar spam, lanzar ataques DDoS o minar criptomonedas."
  },
  {
    question: "El 'cifrado' (encryption) convierte la información en un código para protegerla del acceso no autorizado.",
    answer: true,
    explanation: "¡Verdadero! El cifrado es fundamental para la privacidad y seguridad de tus datos, asegurando que solo las personas autorizadas puedan leerlos."
  },
  {
    question: "No es necesario preocuparse por la seguridad de los dispositivos IoT (Internet de las Cosas) como cámaras inteligentes o asistentes de voz.",
    answer: false,
    explanation: "¡Falso! Estos dispositivos también son puntos de entrada potenciales para los atacantes. Asegúrate de cambiar las contraseñas predeterminadas y mantenerlos actualizados."
  },
  {
    question: "Un 'ataque de fuerza bruta' intenta adivinar contraseñas probando todas las combinaciones posibles.",
    answer: true,
    explanation: "¡Verdadero! Es un ataque persistente que puede tener éxito si tu contraseña es corta o predecible. ¡Por eso, contraseñas largas y complejas son clave!"
  },
  {
    question: "El 'spam' son solo correos publicitarios molestos y nunca contienen amenazas de seguridad.",
    answer: false,
    explanation: "¡Falso! Aunque la mayoría es inofensivo, el spam a menudo se utiliza para distribuir phishing, malware o estafas. ¡No confíes en ellos!"
  },
  {
    question: "Un 'backdoor' es una forma legítima de acceder a un sistema para mantenimiento.",
    answer: false,
    explanation: "¡Falso! Un backdoor es un método oculto para eludir la seguridad normal, a menudo instalado por atacantes para mantener el acceso. ¡Es una vulnerabilidad grave!"
  },
  {
    question: "El 'carding' se refiere al uso fraudulento de tarjetas de crédito robadas.",
    answer: true,
    explanation: "¡Verdadero! Es un delito cibernético que implica el robo y uso de datos de tarjetas de crédito. ¡Protege tus datos de pago y revisa tus extractos!"
  },
  {
    question: "Un 'drive-by download' requiere que hagas clic en un enlace para que se descargue el malware.",
    answer: false,
    explanation: "¡Falso! Un drive-by download ocurre automáticamente al visitar un sitio web comprometido, sin necesidad de que hagas clic en nada. ¡Mantén tu navegador actualizado!"
  },
  {
    question: "Un 'hash' es una forma de encriptación reversible de datos.",
    answer: false,
    explanation: "¡Falso! Un hash es una función unidireccional. No puedes revertir un hash para obtener los datos originales. Se usa para verificar la integridad, no para encriptar."
  },
  {
    question: "Un 'honeypot' es un sistema diseñado para atraer y atrapar a los atacantes.",
    answer: true,
    explanation: "¡Verdadero! Los honeypots son trampas de seguridad que simulan sistemas vulnerables para estudiar las tácticas de los atacantes y recopilar inteligencia."
  },
  {
    question: "Un 'man-in-the-middle attack' (MitM) ocurre cuando un atacante intercepta la comunicación entre dos partes.",
    answer: true,
    explanation: "¡Verdadero! El atacante se interpone en la conversación, pudiendo leer o modificar la información. ¡Por eso, HTTPS y VPN son cruciales!"
  },
  {
    question: "El 'phreaking' es un tipo de ataque que manipula las redes telefónicas.",
    answer: true,
    explanation: "¡Verdadero! Históricamente, el phreaking se usaba para hacer llamadas gratuitas o acceder a sistemas telefónicos. Hoy en día, sus variantes son más sofisticadas."
  },
  {
    question: "Un 'sniffer de paquetes' es una herramienta que solo puede ser usada por hackers maliciosos.",
    answer: false,
    explanation: "¡Falso! Los sniffers de paquetes son herramientas legítimas usadas por administradores de red para diagnosticar problemas, aunque también pueden ser usadas maliciosamente."
  },
  {
    question: "El 'spyware' es un software que te ayuda a proteger tu privacidad en línea.",
    answer: false,
    explanation: "¡Falso! El spyware hace exactamente lo contrario: recopila información sobre ti sin tu consentimiento y la envía a terceros. ¡Es una amenaza a tu privacidad!"
  },
  {
    question: "El 'vishing' es un ataque de phishing que se realiza a través de llamadas telefónicas.",
    answer: true,
    explanation: "¡Verdadero! El vishing es el phishing por voz. Los atacantes te llaman haciéndose pasar por alguien de confianza para engañarte y obtener información."
  },
  {
    question: "Un 'web application firewall' (WAF) protege tu computadora de virus.",
    answer: false,
    explanation: "¡Falso! Un WAF protege las aplicaciones web de ataques específicos, no tu computadora personal. Es una capa de seguridad para servidores web."
  },
  {
    question: "El 'cross-site scripting' (XSS) es una vulnerabilidad que permite a los atacantes inyectar código malicioso en sitios web.",
    answer: true,
    explanation: "¡Verdadero! El XSS permite a los atacantes ejecutar scripts en el navegador de los usuarios que visitan un sitio web vulnerable, lo que puede llevar al robo de sesiones o datos."
  },
  {
    question: "Un 'SQL injection' es un tipo de ataque que explota vulnerabilidades en bases de datos.",
    answer: true,
    explanation: "¡Verdadero! Permite a los atacantes manipular o acceder a información de la base de datos de un sitio web, a menudo robando datos sensibles."
  },
  {
    question: "Un 'buffer overflow' es un error de programación que puede ser explotado para ejecutar código malicioso.",
    answer: true,
    explanation: "¡Verdadero! Ocurre cuando un programa intenta escribir más datos de los que un espacio de memoria puede contener, lo que puede ser aprovechado por un atacante."
  },
  {
    question: "El 'port scanning' es una técnica usada por los atacantes para encontrar puertos abiertos en una red.",
    answer: true,
    explanation: "¡Verdadero! Los atacantes escanean puertos para identificar servicios activos y posibles puntos de entrada vulnerables en un sistema o red."
  },
  {
    question: "Un 'social engineering toolkit' (SET) es un software para gestionar redes sociales.",
    answer: false,
    explanation: "¡Falso! El SET es un conjunto de herramientas para realizar ataques de ingeniería social, facilitando la creación de engaños para manipular a las víctimas."
  },
  {
    question: "El 'payload' de un malware es la parte que realmente causa el daño o realiza la acción maliciosa.",
    answer: true,
    explanation: "¡Verdadero! Es la 'carga útil' del ataque, lo que el malware está diseñado para hacer una vez que ha infectado un sistema."
  },
  {
    question: "El usuario 'root' en sistemas Linux/Unix tiene privilegios limitados para mayor seguridad.",
    answer: false,
    explanation: "¡Falso! El usuario 'root' tiene los máximos privilegios, control total sobre el sistema. Por eso, obtener acceso de root es el objetivo principal de muchos atacantes."
  },
  {
    question: "Un 'shell' en ciberseguridad es una interfaz gráfica de usuario para hackers.",
    answer: false,
    explanation: "¡Falso! Un shell es una interfaz de línea de comandos. Permite a los atacantes ejecutar comandos directamente en el sistema operativo de la víctima."
  },
  {
    question: "El 'spoofing de IP' es una técnica para acelerar tu conexión a internet.",
    answer: false,
    explanation: "¡Falso! El spoofing de IP es la suplantación de una dirección IP para ocultar la identidad real del atacante o para engañar a un sistema."
  },
  {
    question: "Un 'watering hole attack' es un ataque dirigido a un grupo específico de usuarios a través de un sitio web que visitan con frecuencia.",
    answer: true,
    explanation: "¡Verdadero! Los atacantes infectan sitios web populares entre sus víctimas para comprometer sus dispositivos cuando los visitan. Es como una emboscada digital."
  },
  {
    question: "El 'zero-trust model' de seguridad confía en todos los usuarios dentro de la red.",
    answer: false,
    explanation: "¡Falso! El modelo de confianza cero ('zero-trust') no confía en nadie, ni dentro ni fuera de la red. Todo acceso debe ser verificado y autorizado continuamente."
  }
];

const Games = () => {
  const [currentQuestions, setCurrentQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [feedback, setFeedback] = useState(null); // 'correct', 'incorrect'
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  const NUM_GAME_QUESTIONS = 10; // Fixed number of questions for the game

  const startGame = () => {
    const shuffledQuestions = [...allTrueFalseQuestions].sort(() => 0.5 - Math.random());
    setCurrentQuestions(shuffledQuestions.slice(0, NUM_GAME_QUESTIONS));
    setCurrentQuestionIndex(0);
    setFeedback(null);
    setShowExplanation(false);
    setScore(0);
    setGameCompleted(false);
    setGameStarted(true);
  };

  useEffect(() => {
    if (gameStarted && currentQuestions.length === 0) {
      startGame(); // Start game if it's initiated and questions are not loaded
    }
  }, [gameStarted, currentQuestions.length]);

  const currentQuestion = currentQuestions[currentQuestionIndex];

  const handleAnswer = (userAnswer) => {
    if (feedback !== null) return; // Prevent multiple clicks
    if (userAnswer === currentQuestion.answer) {
      setFeedback('correct');
      setScore(score + 1);
    } else {
      setFeedback('incorrect');
    }
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    setFeedback(null);
    setShowExplanation(false);
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setGameCompleted(true);
    }
  };

  const handleRestartGame = () => {
    setGameStarted(false);
  };

  if (!gameStarted) {
    return (
      <motion.div
        className="container mx-auto px-4 py-12 min-h-[calc(100vh-160px)] flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="bg-white rounded-2xl p-10 shadow-xl border border-gray-200 text-center max-w-lg w-full"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <h2 className="text-4xl font-extrabold text-gray-800 mb-6">¡Juega y Aprende!</h2>
          <p className="text-lg text-gray-700 mb-8">
            Pondremos a prueba tus conocimientos con {NUM_GAME_QUESTIONS} preguntas aleatorias de Verdadero o Falso. ¡Demuestra que no eres un blanco fácil!
          </p>
          <motion.button
            onClick={startGame}
            className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Gamepad className="w-6 h-6 mr-3" />
            Empezar Juego
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  if (gameCompleted) {
    return (
      <motion.div
        className="container mx-auto px-4 py-12 min-h-[calc(100vh-160px)] flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="bg-white rounded-2xl p-10 shadow-xl border border-gray-200 text-center max-w-lg w-full"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <h2 className="text-4xl font-extrabold text-gray-800 mb-6">¡Juego Completado!</h2>
          <p className="text-2xl text-gray-700 mb-8">
            Tu puntuación: <span className="font-bold text-blue-600">{score}</span> de <span className="font-bold text-purple-600">{currentQuestions.length}</span>
          </p>
          <motion.button
            onClick={handleRestartGame}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RefreshCw className="w-6 h-6 mr-3" />
            Jugar de Nuevo
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  if (!currentQuestion) {
    return (
      <motion.div
        className="container mx-auto px-4 py-12 min-h-[calc(100vh-160px)] flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-xl text-gray-700">Cargando juego...</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="container mx-auto px-4 py-12 min-h-[calc(100vh-160px)] flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200 max-w-2xl w-full"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">
            Pregunta {currentQuestionIndex + 1} de {currentQuestions.length}
          </h3>
          <div className="text-xl font-semibold text-gray-600">
            Puntuación: {score}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xl font-medium text-gray-700 mb-8 leading-relaxed">
              {currentQuestion.question}
            </p>

            <div className="flex justify-center gap-6 mb-8">
              <motion.button
                onClick={() => handleAnswer(true)}
                disabled={feedback !== null}
                className={`flex-1 px-8 py-4 rounded-xl text-lg font-semibold shadow-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                  feedback === 'correct' && currentQuestion.answer === true
                    ? 'bg-green-500 text-white'
                    : feedback === 'incorrect' && currentQuestion.answer === false && feedback !== null
                    ? 'bg-gray-200 text-gray-500'
                    : feedback === 'incorrect' && currentQuestion.answer === true && feedback !== null
                    ? 'bg-red-500 text-white'
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
                whileHover={{ scale: feedback === null ? 1.05 : 1 }}
                whileTap={{ scale: feedback === null ? 0.95 : 1 }}
              >
                {feedback === 'correct' && currentQuestion.answer === true && <Check className="w-6 h-6" />}
                {feedback === 'incorrect' && currentQuestion.answer === true && <X className="w-6 h-6" />}
                Verdadero
              </motion.button>
              <motion.button
                onClick={() => handleAnswer(false)}
                disabled={feedback !== null}
                className={`flex-1 px-8 py-4 rounded-xl text-lg font-semibold shadow-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                  feedback === 'correct' && currentQuestion.answer === false
                    ? 'bg-green-500 text-white'
                    : feedback === 'incorrect' && currentQuestion.answer === true && feedback !== null
                    ? 'bg-gray-200 text-gray-500'
                    : feedback === 'incorrect' && currentQuestion.answer === false && feedback !== null
                    ? 'bg-red-500 text-white'
                    : 'bg-purple-500 text-white hover:bg-purple-600'
                }`}
                whileHover={{ scale: feedback === null ? 1.05 : 1 }}
                whileTap={{ scale: feedback === null ? 0.95 : 1 }}
              >
                {feedback === 'correct' && currentQuestion.answer === false && <Check className="w-6 h-6" />}
                {feedback === 'incorrect' && currentQuestion.answer === false && <X className="w-6 h-6" />}
                Falso
              </motion.button>
            </div>

            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className={`p-4 rounded-lg mb-8 ${
                  feedback === 'correct'
                    ? 'bg-green-50 border-l-4 border-green-500 text-green-800'
                    : 'bg-red-50 border-l-4 border-red-500 text-red-800'
                }`}
              >
                <p className="font-semibold mb-2 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  Explicación:
                </p>
                <p>{currentQuestion.explanation}</p>
              </motion.div>
            )}

            <motion.button
              onClick={handleNextQuestion}
              disabled={feedback === null}
              className={`w-full px-8 py-4 rounded-xl text-lg font-semibold shadow-lg transition-all duration-300 flex items-center justify-center ${
                feedback !== null
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-xl hover:scale-105'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              whileHover={{ scale: feedback !== null ? 1.05 : 1 }}
              whileTap={{ scale: feedback !== null ? 0.95 : 1 }}
            >
              Siguiente Pregunta
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Games;