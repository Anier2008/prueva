import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, CheckCircle, XCircle, Lightbulb, RefreshCw, Code } from 'lucide-react';

const allExercises = [
  {
    id: 1,
    title: "Identifica el Phishing",
    description: "Analiza el siguiente correo electrónico y decide si es un intento de phishing o un correo legítimo. ¡Tu dinero (virtual) depende de ello!",
    scenario: {
      from: "soporte@banco-seguro.com",
      subject: "¡Alerta de seguridad! Tu cuenta ha sido comprometida.",
      body: "Estimado cliente,\n\nHemos detectado actividad sospechosa en su cuenta bancaria. Para proteger su información, hemos bloqueado temporalmente su acceso.\n\nPor favor, haga clic en el siguiente enlace para verificar su identidad y desbloquear su cuenta inmediatamente:\n\nhttps://www.banco-seguro.com.login.verify.xyz/login\n\nSi no verifica su cuenta en las próximas 24 horas, será suspendida permanentemente.\n\nAtentamente,\nEl Equipo de Seguridad de Banco Seguro",
      clues: [
        "La dirección del remitente parece legítima, pero fíjate bien en el dominio.",
        "El asunto es alarmante y crea un sentido de urgencia.",
        "El enlace no es el dominio oficial del banco, aunque lo intenta simular.",
        "Amenaza con suspender la cuenta si no actúas rápidamente."
      ]
    },
    solution: "Este es un claro intento de phishing. Aunque el remitente y el asunto intentan engañar, el dominio del enlace es falso y la urgencia es una táctica común de los estafadores. ¡Nunca hagas clic en enlaces sospechosos y verifica siempre la URL real!",
    isPhishing: true,
    type: 'phishing'
  },
  {
    id: 2,
    title: "Crea una Contraseña Segura",
    description: "Te han pedido crear una contraseña para tu nueva cuenta de 'SuperSecreto'. La contraseña debe ser segura. Intenta crear una que cumpla con los requisitos y luego evalúala.",
    scenario: {
      requirements: [
        "Mínimo 12 caracteres",
        "Al menos una letra mayúscula",
        "Al menos una letra minúscula",
        "Al menos un número",
        "Al menos un símbolo (!@#$%^&*)"
      ],
      examples: [
        "ContraseñaDébil123",
        "MiPerroEsElMejor!",
        "P4ssw0rdS3gur4.2024"
      ]
    },
    solution: "Una contraseña segura debe ser larga, compleja y única. Un buen ejemplo sería 'LaCiberSeguridadEsGenial!2025#'. Evita información personal, palabras de diccionario y patrones predecibles. ¡Usa un gestor de contraseñas para no tener que recordarlas todas!",
    type: 'password'
  },
  {
    id: 3,
    title: "Actualizaciones de Software",
    description: "Tu sistema operativo te notifica que hay actualizaciones disponibles. ¿Qué deberías hacer y por qué?",
    scenario: {
      notification: "Actualizaciones de sistema disponibles. Se recomienda instalar para mejorar la seguridad y el rendimiento.",
      options: [
        "Ignorar la notificación, las actualizaciones solo ralentizan mi computadora.",
        "Instalarlas inmediatamente, ya que a menudo incluyen parches de seguridad críticos.",
        "Esperar unos meses para ver si otros usuarios tienen problemas con la actualización.",
        "Desactivar las actualizaciones automáticas para tener más control."
      ]
    },
    solution: "La respuesta correcta es 'Instalarlas inmediatamente'. Las actualizaciones de software son cruciales porque corrigen vulnerabilidades de seguridad que los atacantes podrían explotar. Retrasarlas te deja expuesto a riesgos conocidos. ¡No seas perezoso con tu seguridad!",
    correctOption: "Instalarlas inmediatamente, ya que a menudo incluyen parches de seguridad críticos.",
    type: 'multiple_choice'
  },
  {
    id: 4,
    title: "Reconoce el Malware",
    description: "Estás navegando por internet y de repente aparece una ventana emergente. ¿Es legítima o un intento de 'scareware'?",
    scenario: {
      popup: "¡ADVERTENCIA! Su computadora está infectada con 15 virus. Su información personal y bancaria está en riesgo. Haga clic aquí para descargar nuestro antivirus y limpiar su sistema AHORA.",
      clues: [
        "Mensaje alarmante y urgente.",
        "Afirma haber detectado múltiples virus sin un escaneo previo.",
        "Pide que descargues un software desconocido inmediatamente.",
        "No proviene de tu antivirus instalado."
      ]
    },
    solution: "Este es un clásico 'scareware'. Los mensajes alarmantes y la urgencia son tácticas para asustarte y hacer que descargues software malicioso o inútil. Tu antivirus legítimo nunca te alertará de esta manera. ¡Cierra la ventana y no hagas clic en nada!",
    isScareware: true,
    type: 'scareware'
  },
  {
    id: 5,
    title: "Uso de Wi-Fi Pública",
    description: "Estás en una cafetería y necesitas revisar tu correo electrónico. Hay una red Wi-Fi gratuita disponible. ¿Qué precauciones deberías tomar?",
    scenario: {
      options: [
        "Conectarme y usarla normalmente, es gratis.",
        "Conectarme, pero solo para navegar por sitios web no importantes.",
        "Usar una VPN antes de conectarme y evitar transacciones sensibles.",
        "No conectarme en absoluto, es demasiado riesgoso."
      ]
    },
    solution: "La mejor opción es 'Usar una VPN antes de conectarme y evitar transacciones sensibles'. Las redes Wi-Fi públicas son inherentemente inseguras porque otros usuarios pueden interceptar tus datos. Una VPN encripta tu conexión, y aun así, es mejor evitar operaciones bancarias o compras en línea en estas redes.",
    correctOption: "Usar una VPN antes de conectarme y evitar transacciones sensibles.",
    type: 'multiple_choice'
  },
  {
    id: 6,
    title: "Autenticación de Dos Factores (2FA)",
    description: "Tu banco te ofrece activar la autenticación de dos factores. ¿Deberías hacerlo y por qué?",
    scenario: {
      options: [
        "No, es una molestia y hace que iniciar sesión sea más lento.",
        "Sí, porque añade una capa extra de seguridad a mi cuenta.",
        "Solo si mi contraseña es muy débil.",
        "Solo para cuentas muy importantes, no para todas."
      ]
    },
    solution: "Definitivamente 'Sí, porque añade una capa extra de seguridad a mi cuenta'. El 2FA es una de las medidas de seguridad más efectivas. Aunque tu contraseña sea comprometida, el atacante necesitará un segundo factor (como un código de tu teléfono) para acceder. ¡Actívalo en todas las cuentas que lo permitan!",
    correctOption: "Sí, porque añade una capa extra de seguridad a mi cuenta.",
    type: 'multiple_choice'
  },
  {
    id: 7,
    title: "Gestión de Permisos de Aplicaciones",
    description: "Descargas una nueva aplicación de linterna para tu teléfono. Durante la instalación, pide permisos para acceder a tus contactos, micrófono y ubicación. ¿Qué deberías hacer?",
    scenario: {
      options: [
        "Aceptar todos los permisos para que la aplicación funcione correctamente.",
        "Rechazar todos los permisos, la aplicación no los necesita.",
        "Aceptar solo los permisos que tengan sentido para una linterna (ej. cámara para el flash).",
        "Desinstalar la aplicación inmediatamente, es sospechosa."
      ]
    },
    solution: "La opción más segura es 'Aceptar solo los permisos que tengan sentido para una linterna'. Una aplicación de linterna no necesita acceso a tus contactos o micrófono. Conceder permisos excesivos puede permitir que la aplicación recopile tus datos o realice acciones maliciosas sin tu conocimiento. ¡Sé crítico con los permisos!",
    correctOption: "Aceptar solo los permisos que tengan sentido para una linterna (ej. cámara para el flash).",
    type: 'multiple_choice'
  },
  {
    id: 8,
    title: "Reconoce un Ataque de Ingeniería Social",
    description: "Recibes una llamada de alguien que dice ser de soporte técnico de tu proveedor de internet. Te dice que han detectado un problema grave en tu conexión y te pide que le des acceso remoto a tu computadora para solucionarlo. ¿Qué haces?",
    scenario: {
      options: [
        "Le doy acceso inmediatamente, quiero que mi internet funcione.",
        "Le pido su nombre y número de empleado para verificarlo.",
        "Cuelgo y llamo directamente a mi proveedor de internet usando el número oficial.",
        "Le digo que no tengo tiempo y que me llame más tarde."
      ]
    },
    solution: "La acción más segura es 'Cuelgo y llamo directamente a mi proveedor de internet usando el número oficial'. Es un clásico ataque de ingeniería social. Las empresas legítimas rara vez te llamarán para pedir acceso remoto sin previo aviso. Siempre verifica la identidad de quien llama a través de canales oficiales.",
    correctOption: "Cuelgo y llamo directamente a mi proveedor de internet usando el número oficial.",
    type: 'multiple_choice'
  },
  {
    id: 9,
    title: "Copia de Seguridad de Datos",
    description: "Tu computadora empieza a hacer ruidos extraños y temes que el disco duro pueda fallar. ¿Qué deberías haber hecho antes para proteger tus archivos?",
    scenario: {
      options: [
        "Rezar para que no falle.",
        "Tener una copia de seguridad reciente de todos mis archivos importantes.",
        "Comprar un disco duro nuevo y esperar a que falle el actual.",
        "Guardar todo en la nube sin verificar la seguridad del servicio."
      ]
    },
    solution: "La respuesta correcta es 'Tener una copia de seguridad reciente de todos mis archivos importantes'. Las copias de seguridad son esenciales para protegerte contra la pérdida de datos por fallos de hardware, ataques de ransomware o errores humanos. ¡Hazlas regularmente y guárdalas en un lugar seguro!",
    correctOption: "Tener una copia de seguridad reciente de todos mis archivos importantes.",
    type: 'multiple_choice'
  },
  {
    id: 10,
    title: "Navegación Segura",
    description: "Estás a punto de realizar una compra en línea en un sitio web que no conoces. ¿Qué elementos de seguridad deberías buscar en la barra de direcciones del navegador?",
    scenario: {
      options: [
        "Solo el nombre del sitio web.",
        "Un candado cerrado y 'HTTPS' al principio de la URL.",
        "Que la URL sea muy corta.",
        "Que el sitio tenga muchos anuncios."
      ]
    },
    solution: "Debes buscar 'Un candado cerrado y 'HTTPS' al principio de la URL'. El candado y HTTPS indican que la conexión es segura y encriptada, protegiendo tus datos de pago. Si no ves esto, ¡cierra la página y busca otro sitio!",
    correctOption: "Un candado cerrado y 'HTTPS' al principio de la URL.",
    type: 'multiple_choice'
  },
  {
    id: 11,
    title: "Correo de Restablecimiento de Contraseña",
    description: "Recibes un correo electrónico de una red social que usas, indicando que alguien ha solicitado un restablecimiento de contraseña para tu cuenta. Tú no lo solicitaste. ¿Qué deberías hacer?",
    scenario: {
      options: [
        "Hacer clic en el enlace del correo para cancelar la solicitud.",
        "Ignorar el correo, ya que no lo solicitaste.",
        "Ir directamente al sitio web de la red social (sin usar el enlace del correo) y cambiar tu contraseña.",
        "Responder al correo preguntando quién lo solicitó."
      ]
    },
    solution: "La mejor acción es 'Ir directamente al sitio web de la red social (sin usar el enlace del correo) y cambiar tu contraseña'. Alguien podría estar intentando acceder a tu cuenta. Nunca uses enlaces de correos sospechosos. Cambiar tu contraseña directamente en el sitio oficial asegura que estás en el lugar correcto y que la solicitud no deseada no tendrá éxito.",
    correctOption: "Ir directamente al sitio web de la red social (sin usar el enlace del correo) y cambiar tu contraseña.",
    type: 'multiple_choice'
  },
  {
    id: 12,
    title: "Dispositivos USB Desconocidos",
    description: "Encuentras una memoria USB en el estacionamiento de tu trabajo. No sabes de quién es. ¿Qué haces?",
    scenario: {
      options: [
        "La conecto a mi computadora para ver qué contiene y encontrar al dueño.",
        "La entrego al departamento de TI o seguridad de la empresa.",
        "La guardo para usarla yo mismo, ¡es un regalo gratis!",
        "La tiro a la basura, no quiero problemas."
      ]
    },
    solution: "La acción más segura es 'La entrego al departamento de TI o seguridad de la empresa'. Las memorias USB desconocidas pueden contener malware diseñado para infectar tu computadora o la red de tu empresa. Es una táctica común de ataque. ¡Nunca las conectes a tus dispositivos!",
    correctOption: "La entrego al departamento de TI o seguridad de la empresa.",
    type: 'multiple_choice'
  },
  {
    id: 13,
    title: "Privacidad en Redes Sociales",
    description: "Estás configurando tu perfil en una nueva red social. ¿Qué nivel de privacidad deberías elegir para tus publicaciones y datos personales?",
    scenario: {
      options: [
        "Público, para que todos puedan ver mis cosas.",
        "Solo amigos, para controlar quién ve mi contenido.",
        "Personalizado, para elegir quién ve cada publicación.",
        "No importa, las redes sociales son seguras por defecto."
      ]
    },
    solution: "La opción más recomendable es 'Solo amigos, para controlar quién ve mi contenido' o 'Personalizado'. Compartir información públicamente puede exponer tus datos a ciberdelincuentes o a personas con malas intenciones. Siempre revisa y ajusta la configuración de privacidad para limitar quién puede ver tu información.",
    correctOption: "Solo amigos, para controlar quién ve mi contenido.",
    type: 'multiple_choice'
  },
  {
    id: 14,
    title: "Reconoce un Ataque de 'Vishing'",
    description: "Recibes una llamada telefónica de alguien que se identifica como un técnico de Microsoft. Te dice que tu computadora está enviando errores y que necesita acceder a ella para solucionarlo. ¿Qué haces?",
    scenario: {
      options: [
        "Le doy acceso remoto, ya que es de Microsoft y deben saber lo que hacen.",
        "Le pido que me envíe un correo electrónico oficial para verificar su identidad.",
        "Cuelgo inmediatamente, ya que Microsoft nunca te llamaría sin que lo solicites.",
        "Intento solucionar el problema yo mismo antes de darle acceso."
      ]
    },
    solution: "La acción correcta es 'Cuelgo inmediatamente, ya que Microsoft nunca te llamaría sin que lo solicites'. Este es un ataque de 'vishing' (phishing por voz). Las grandes empresas de tecnología no te contactarán de esta manera para ofrecer soporte no solicitado. Su objetivo es obtener acceso a tu computadora o robar tu información.",
    correctOption: "Cuelgo inmediatamente, ya que Microsoft nunca te llamaría sin que lo solicites.",
    type: 'multiple_choice'
  },
  {
    id: 15,
    title: "Uso de Gestores de Contraseñas",
    description: "¿Cuál es el principal beneficio de usar un gestor de contraseñas?",
    scenario: {
      options: [
        "Me permite recordar una sola contraseña maestra para todas mis cuentas.",
        "Genera contraseñas débiles pero fáciles de recordar.",
        "Almacena mis contraseñas en un lugar inseguro para que pueda acceder a ellas desde cualquier lugar.",
        "Elimina la necesidad de usar autenticación de dos factores."
      ]
    },
    solution: "El principal beneficio es que 'Me permite recordar una sola contraseña maestra para todas mis cuentas'. Un gestor de contraseñas te permite usar contraseñas únicas y complejas para cada sitio, mientras tú solo necesitas recordar una contraseña maestra. Esto mejora drásticamente tu seguridad sin sacrificar la comodidad.",
    correctOption: "Me permite recordar una sola contraseña maestra para todas mis cuentas.",
    type: 'multiple_choice'
  },
  {
    id: 16,
    title: "Identifica un Enlace Malicioso",
    description: "Estás en una página web y ves un enlace que dice 'Haz clic aquí para ganar un iPhone gratis'. El texto del enlace es 'www.sorteo-iphone.com', pero al pasar el ratón por encima, la URL real que aparece en la parte inferior del navegador es 'www.malware-gratis.xyz'. ¿Qué haces?",
    scenario: {
      options: [
        "Hago clic, ¡un iPhone gratis es un iPhone gratis!",
        "Hago clic, pero con cuidado, por si acaso.",
        "No hago clic, la URL real es sospechosa.",
        "Copio la URL y la pego en un buscador para ver si es legítima."
      ]
    },
    solution: "La acción correcta es 'No hago clic, la URL real es sospechosa'. Esto es un intento de 'URL spoofing' o engaño. El texto visible del enlace es una cosa, pero la URL a la que realmente te lleva es otra. Siempre verifica la URL real antes de hacer clic, especialmente si parece demasiado bueno para ser verdad.",
    correctOption: "No hago clic, la URL real es sospechosa.",
    type: 'multiple_choice'
  },
  {
    id: 17,
    title: "Protección contra Ransomware",
    description: "Si tu computadora fuera infectada con ransomware y tus archivos estuvieran encriptados, ¿cuál sería la mejor manera de recuperarlos sin pagar el rescate?",
    scenario: {
      options: [
        "Reinstalar el sistema operativo sin hacer nada más.",
        "Usar un software de recuperación de datos que promete desencriptar todo.",
        "Restaurar tus archivos desde una copia de seguridad reciente y limpia.",
        "Contactar a los atacantes y negociar un precio más bajo."
      ]
    },
    solution: "La mejor manera es 'Restaurar tus archivos desde una copia de seguridad reciente y limpia'. Las copias de seguridad son tu defensa más efectiva contra el ransomware. Si tienes una copia de tus archivos en otro lugar, puedes limpiar tu sistema y restaurar tus datos sin ceder al chantaje de los atacantes.",
    correctOption: "Restaurar tus archivos desde una copia de seguridad reciente y limpia.",
    type: 'multiple_choice'
  },
  {
    id: 18,
    title: "Seguridad en Dispositivos Móviles",
    description: "Pierdes tu teléfono móvil. ¿Qué medida de seguridad deberías haber activado previamente para proteger tus datos?",
    scenario: {
      options: [
        "No tener ninguna contraseña para facilitar el acceso.",
        "Activar el bloqueo de pantalla con PIN/patrón/biometría y la función de borrado remoto.",
        "Guardar todas tus contraseñas en una nota en el teléfono.",
        "No guardar ninguna información personal en el teléfono."
      ]
    },
    solution: "Debes 'Activar el bloqueo de pantalla con PIN/patrón/biometría y la función de borrado remoto'. Un bloqueo de pantalla fuerte impide el acceso inmediato. La función de borrado remoto te permite eliminar todos tus datos del teléfono a distancia si no lo recuperas, protegiendo tu privacidad.",
    correctOption: "Activar el bloqueo de pantalla con PIN/patrón/biometría y la función de borrado remoto.",
    type: 'multiple_choice'
  },
  {
    id: 19,
    title: "Uso de Redes Sociales y Privacidad",
    description: "Publicas una foto de tus vacaciones en una red social. ¿Qué información deberías evitar compartir públicamente en la foto o en la descripción?",
    scenario: {
      options: [
        "El nombre del hotel donde te hospedas.",
        "La ciudad y el país donde estás.",
        "La fecha exacta de tu regreso a casa.",
        "Una foto de la playa."
      ]
    },
    solution: "Deberías evitar compartir 'La fecha exacta de tu regreso a casa'. Publicar cuándo estarás fuera de casa es como poner un cartel de 'casa vacía' para los ladrones. Sé consciente de la información que compartes, ya que puede ser utilizada por ciberdelincuentes o ladrones para planificar ataques o robos.",
    correctOption: "La fecha exacta de tu regreso a casa.",
    type: 'multiple_choice'
  },
  {
    id: 20,
    title: "Reconoce un Ataque de 'Smishing'",
    description: "Recibes un mensaje de texto que dice: 'Su paquete ha sido retenido. Haga clic en [enlace] para actualizar la información de envío y evitar cargos adicionales.' ¿Qué haces?",
    scenario: {
      options: [
        "Hago clic en el enlace, estoy esperando un paquete.",
        "Llamo al número de teléfono del remitente para preguntar.",
        "Elimino el mensaje y, si espero un paquete, verifico su estado directamente en la web oficial de la empresa de paquetería.",
        "Reenvío el mensaje a mis amigos para ver si ellos también lo recibieron."
      ]
    },
    solution: "La acción más segura es 'Elimino el mensaje y, si espero un paquete, verifico su estado directamente en la web oficial de la empresa de paquetería'. Este es un ataque de 'smishing'. Los estafadores usan la urgencia y la curiosidad para que hagas clic en enlaces maliciosos. Siempre verifica el estado de tus envíos en la página oficial de la empresa.",
    correctOption: "Elimino el mensaje y, si espero un paquete, verifico su estado directamente en la web oficial de la empresa de paquetería.",
    type: 'multiple_choice'
  }
];

const Exercises = () => {
  const [currentExercises, setCurrentExercises] = useState([]);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [userPassword, setUserPassword] = useState('');
  const [passwordFeedback, setPasswordFeedback] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [optionFeedback, setOptionFeedback] = useState(null);
  const [exerciseStarted, setExerciseStarted] = useState(false);

  const NUM_EXERCISES = 10;

  const startExercises = () => {
    const shuffledExercises = [...allExercises].sort(() => 0.5 - Math.random());
    setCurrentExercises(shuffledExercises.slice(0, NUM_EXERCISES));
    setCurrentExerciseIndex(0);
    setShowSolution(false);
    setUserPassword('');
    setPasswordFeedback([]);
    setSelectedOption(null);
    setOptionFeedback(null);
    setExerciseStarted(true);
  };

  useEffect(() => {
    if (exerciseStarted && currentExercises.length === 0) {
      startExercises(); // Start exercises if initiated and not loaded
    }
  }, [exerciseStarted, currentExercises.length]);

  const currentExercise = currentExercises[currentExerciseIndex];

  const handleNextExercise = () => {
    setShowSolution(false);
    setUserPassword('');
    setPasswordFeedback([]);
    setSelectedOption(null);
    setOptionFeedback(null);
    if (currentExerciseIndex < currentExercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
    } else {
      alert("¡Has completado todos los ejercicios! Eres un ciber-genio.");
      setExerciseStarted(false); // Go back to start screen
    }
  };

  const evaluatePassword = () => {
    const feedback = [];
    const password = userPassword;
    const requirements = currentExercise.scenario.requirements;

    if (password.length >= 12) {
      feedback.push({ text: "Longitud mínima (12 caracteres): Cumplido", passed: true });
    } else {
      feedback.push({ text: "Longitud mínima (12 caracteres): Fallido", passed: false });
    }

    if (/[A-Z]/.test(password)) {
      feedback.push({ text: "Al menos una letra mayúscula: Cumplido", passed: true });
    } else {
      feedback.push({ text: "Al menos una letra mayúscula: Fallido", passed: false });
    }

    if (/[a-z]/.test(password)) {
      feedback.push({ text: "Al menos una letra minúscula: Cumplido", passed: true });
    } else {
      feedback.push({ text: "Al menos una letra minúscula: Fallido", passed: false });
    }

    if (/[0-9]/.test(password)) {
      feedback.push({ text: "Al menos un número: Cumplido", passed: true });
    } else {
      feedback.push({ text: "Al menos un número: Fallido", passed: false });
    }

    if (/[!@#$%^&*]/.test(password)) {
      feedback.push({ text: "Al menos un símbolo: Cumplido", passed: true });
    } else {
      feedback.push({ text: "Al menos un símbolo: Fallido", passed: false });
    }

    setPasswordFeedback(feedback);
    setShowSolution(true);
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    if (option === currentExercise.correctOption) {
      setOptionFeedback('correct');
    } else {
      setOptionFeedback('incorrect');
    }
    setShowSolution(true);
  };

  const getOptionClass = (option) => {
    if (!showSolution) return 'hover:bg-blue-100';
    if (option === currentExercise.correctOption) return 'bg-green-200 border-green-500';
    if (option === selectedOption) return 'bg-red-200 border-red-500';
    return 'bg-gray-100';
  };

  if (!exerciseStarted) {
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
          <h2 className="text-4xl font-extrabold text-gray-800 mb-6">¡Ejercita tu Mente Ciber!</h2>
          <p className="text-lg text-gray-700 mb-8">
            Pondremos a prueba tus habilidades con {NUM_EXERCISES} ejercicios prácticos aleatorios. ¡Prepárate para la acción!
          </p>
          <motion.button
            onClick={startExercises}
            className="bg-gradient-to-r from-red-500 to-orange-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Code className="w-6 h-6 mr-3" />
            Empezar Ejercicios
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  if (!currentExercise) {
    return (
      <motion.div
        className="container mx-auto px-4 py-12 min-h-[calc(100vh-160px)] flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-xl text-gray-700">Cargando ejercicios...</p>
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
        className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200 max-w-3xl w-full"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">
            Ejercicio {currentExerciseIndex + 1} de {currentExercises.length}: {currentExercise.title}
          </h3>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentExercise.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              {currentExercise.description}
            </p>

            {currentExercise.type === 'phishing' && (
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-6">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><Terminal className="w-5 h-5" /> Correo Electrónico Sospechoso:</h4>
                <p className="text-sm text-gray-600 mb-1"><strong>De:</strong> {currentExercise.scenario.from}</p>
                <p className="text-sm text-gray-600 mb-1"><strong>Asunto:</strong> {currentExercise.scenario.subject}</p>
                <div className="bg-white p-4 rounded-lg border border-gray-200 mt-3 whitespace-pre-wrap text-sm text-gray-700">
                  {currentExercise.scenario.body}
                </div>
                <p className="mt-4 text-gray-600 font-medium">¿Es phishing? (Sí/No)</p>
                <div className="flex gap-4 mt-2">
                  <motion.button
                    onClick={() => {
                      if (currentExercise.isPhishing) {
                        setOptionFeedback('correct');
                      } else {
                        setOptionFeedback('incorrect');
                      }
                      setShowSolution(true);
                    }}
                    disabled={showSolution}
                    className={`flex-1 px-6 py-3 rounded-xl text-lg font-semibold shadow-md transition-all duration-300 ${
                      showSolution && currentExercise.isPhishing
                        ? 'bg-green-500 text-white'
                        : showSolution && !currentExercise.isPhishing
                        ? 'bg-red-500 text-white'
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                    whileHover={{ scale: showSolution ? 1 : 1.05 }}
                    whileTap={{ scale: showSolution ? 1 : 0.95 }}
                  >
                    Sí
                  </motion.button>
                  <motion.button
                    onClick={() => {
                      if (!currentExercise.isPhishing) {
                        setOptionFeedback('correct');
                      } else {
                        setOptionFeedback('incorrect');
                      }
                      setShowSolution(true);
                    }}
                    disabled={showSolution}
                    className={`flex-1 px-6 py-3 rounded-xl text-lg font-semibold shadow-md transition-all duration-300 ${
                      showSolution && !currentExercise.isPhishing
                        ? 'bg-green-500 text-white'
                        : showSolution && currentExercise.isPhishing
                        ? 'bg-red-500 text-white'
                        : 'bg-purple-500 text-white hover:bg-purple-600'
                    }`}
                    whileHover={{ scale: showSolution ? 1 : 1.05 }}
                    whileTap={{ scale: showSolution ? 1 : 0.95 }}
                  >
                    No
                  </motion.button>
                </div>
              </div>
            )}

            {currentExercise.type === 'password' && (
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-6">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><Terminal className="w-5 h-5" /> Requisitos de Contraseña:</h4>
                <ul className="list-disc list-inside text-gray-700 mb-4">
                  {currentExercise.scenario.requirements.map((req, i) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
                <input
                  type="text"
                  value={userPassword}
                  onChange={(e) => setUserPassword(e.target.value)}
                  placeholder="Escribe tu contraseña aquí..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 mb-4 text-gray-800"
                  disabled={showSolution}
                />
                <motion.button
                  onClick={evaluatePassword}
                  disabled={showSolution || userPassword.length === 0}
                  className={`w-full px-6 py-3 rounded-xl text-lg font-semibold shadow-md transition-all duration-300 ${
                    showSolution || userPassword.length === 0
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                  }`}
                  whileHover={{ scale: showSolution || userPassword.length === 0 ? 1 : 1.05 }}
                  whileTap={{ scale: showSolution || userPassword.length === 0 ? 1 : 0.95 }}
                >
                  Evaluar Contraseña
                </motion.button>
              </div>
            )}

            {currentExercise.type === 'multiple_choice' && (
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-6">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><Terminal className="w-5 h-5" /> Escenario:</h4>
                <p className="text-gray-700 mb-4 italic">"{currentExercise.scenario.notification || currentExercise.description}"</p>
                <h4 className="font-bold text-gray-800 mb-3">¿Qué acción tomarías?</h4>
                <div className="space-y-3">
                  {currentExercise.scenario.options.map((option, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleOptionSelect(option)}
                      disabled={showSolution}
                      className={`w-full text-left px-6 py-4 rounded-xl border-2 font-medium text-lg transition-all duration-300 flex items-center gap-3 ${getOptionClass(option)}`}
                      whileHover={{ scale: showSolution ? 1 : 1.02 }}
                      whileTap={{ scale: showSolution ? 1 : 0.98 }}
                    >
                      {showSolution && (
                        option === currentExercise.correctOption ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : option === selectedOption ? (
                          <XCircle className="w-6 h-6 text-red-600" />
                        ) : (
                          <Lightbulb className="w-6 h-6 text-gray-400" />
                        )
                      )}
                      {!showSolution && <Lightbulb className="w-6 h-6 text-blue-500" />}
                      {option}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {currentExercise.type === 'scareware' && (
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-6">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><Terminal className="w-5 h-5" /> Ventana Emergente Sospechosa:</h4>
                <div className="bg-white p-4 rounded-lg border border-gray-200 mt-3 whitespace-pre-wrap text-sm text-gray-700">
                  {currentExercise.scenario.popup}
                </div>
                <p className="mt-4 text-gray-600 font-medium">¿Es un 'scareware'? (Sí/No)</p>
                <div className="flex gap-4 mt-2">
                  <motion.button
                    onClick={() => {
                      if (currentExercise.isScareware) {
                        setOptionFeedback('correct');
                      } else {
                        setOptionFeedback('incorrect');
                      }
                      setShowSolution(true);
                    }}
                    disabled={showSolution}
                    className={`flex-1 px-6 py-3 rounded-xl text-lg font-semibold shadow-md transition-all duration-300 ${
                      showSolution && currentExercise.isScareware
                        ? 'bg-green-500 text-white'
                        : showSolution && !currentExercise.isScareware
                        ? 'bg-red-500 text-white'
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                    whileHover={{ scale: showSolution ? 1 : 1.05 }}
                    whileTap={{ scale: showSolution ? 1 : 0.95 }}
                  >
                    Sí
                  </motion.button>
                  <motion.button
                    onClick={() => {
                      if (!currentExercise.isScareware) {
                        setOptionFeedback('correct');
                      } else {
                        setOptionFeedback('incorrect');
                      }
                      setShowSolution(true);
                    }}
                    disabled={showSolution}
                    className={`flex-1 px-6 py-3 rounded-xl text-lg font-semibold shadow-md transition-all duration-300 ${
                      showSolution && !currentExercise.isScareware
                        ? 'bg-green-500 text-white'
                        : showSolution && currentExercise.isScareware
                        ? 'bg-red-500 text-white'
                        : 'bg-purple-500 text-white hover:bg-purple-600'
                    }`}
                    whileHover={{ scale: showSolution ? 1 : 1.05 }}
                    whileTap={{ scale: showSolution ? 1 : 0.95 }}
                  >
                    No
                  </motion.button>
                </div>
              </div>
            )}

            <AnimatePresence>
              {showSolution && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="bg-blue-50 border-l-4 border-blue-500 text-blue-800 p-4 rounded-lg mb-8"
                >
                  <p className="font-semibold mb-2 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5" />
                    Solución y Explicación:
                  </p>
                  {currentExercise.type === 'phishing' && (
                    <>
                      <p className={`font-bold ${optionFeedback === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
                        Tu respuesta: {optionFeedback === 'correct' ? '¡Correcto!' : '¡Incorrecto!'}
                      </p>
                      <p className="mt-2">{currentExercise.solution}</p>
                      <p className="mt-4 font-semibold">Pistas clave:</p>
                      <ul className="list-disc list-inside text-sm">
                        {currentExercise.scenario.clues.map((clue, i) => (
                          <li key={i}>{clue}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {currentExercise.type === 'password' && (
                    <>
                      <p className="font-bold mb-2">Evaluación de tu contraseña:</p>
                      <ul className="list-disc list-inside">
                        {passwordFeedback.map((item, i) => (
                          <li key={i} className={item.passed ? 'text-green-700' : 'text-red-700'}>
                            {item.passed ? <CheckCircle className="inline-block w-4 h-4 mr-1" /> : <XCircle className="inline-block w-4 h-4 mr-1" />}
                            {item.text}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4">{currentExercise.solution}</p>
                    </>
                  )}
                  {(currentExercise.type === 'multiple_choice' || currentExercise.type === 'scareware') && (
                    <>
                      <p className={`font-bold ${optionFeedback === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
                        Tu respuesta: {optionFeedback === 'correct' ? '¡Correcto!' : '¡Incorrecto!'}
                      </p>
                      <p className="mt-2">{currentExercise.solution}</p>
                      {currentExercise.type === 'scareware' && (
                        <p className="mt-4 font-semibold">Pistas clave:</p>
                      )}
                      {currentExercise.type === 'scareware' && (
                        <ul className="list-disc list-inside text-sm">
                          {currentExercise.scenario.clues.map((clue, i) => (
                            <li key={i}>{clue}</li>
                          ))}
                        </ul>
                      )}
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              onClick={handleNextExercise}
              disabled={!showSolution}
              className={`w-full px-8 py-4 rounded-xl text-lg font-semibold shadow-lg transition-all duration-300 flex items-center justify-center ${
                showSolution
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-xl hover:scale-105'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              whileHover={{ scale: showSolution ? 1.05 : 1 }}
              whileTap={{ scale: showSolution ? 0.95 : 1 }}
            >
              Siguiente Ejercicio
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Exercises;