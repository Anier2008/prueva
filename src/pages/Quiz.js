import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, CheckCircle, XCircle, RefreshCw, Settings } from 'lucide-react';

const allQuizQuestions = {
  easy: [
    {
      question: "¿Qué es el 'phishing'?",
      options: [
        "Un tipo de pesca deportiva",
        "Un ataque donde intentan obtener información sensible haciéndose pasar por una entidad confiable",
        "Un software malicioso que encripta tus archivos",
        "Una técnica para mejorar la velocidad de internet"
      ],
      answer: "Un ataque donde intentan obtener información sensible haciéndose pasar por una entidad confiable",
      explanation: "El phishing es un engaño digital. Te envían correos o mensajes falsos para que les des tus datos. ¡No caigas en la trampa!"
    },
    {
      question: "¿Por qué es importante usar contraseñas diferentes para cada sitio?",
      options: [
        "Para ejercitar la memoria",
        "Para que si una contraseña es comprometida, las demás sigan seguras",
        "Porque es más divertido",
        "No es importante, todas deben ser iguales"
      ],
      answer: "Para que si una contraseña es comprometida, las demás sigan seguras",
      explanation: "Si usas la misma contraseña en todos lados y una se filtra, ¡todas tus cuentas están en riesgo! Sé original, no flojo."
    },
    {
      question: "¿Qué es la autenticación de dos factores (2FA)?",
      options: [
        "Un método para iniciar sesión dos veces",
        "Una capa extra de seguridad que requiere una segunda verificación",
        "Un sistema para compartir tu contraseña con dos personas",
        "Un tipo de conexión a internet"
      ],
      answer: "Una capa extra de seguridad que requiere una segunda verificación",
      explanation: "El 2FA es como tener dos cerraduras en tu puerta. Aunque alguien tenga tu contraseña, necesitará un segundo código (de tu teléfono, por ejemplo) para entrar. ¡Más seguridad, menos preocupaciones!"
    },
    {
      question: "¿Qué debes hacer si recibes un correo sospechoso de tu banco pidiéndote que hagas clic en un enlace?",
      options: [
        "Hacer clic inmediatamente para ver qué pasa",
        "Responder al correo pidiendo más información",
        "Eliminarlo y, si tienes dudas, contactar al banco directamente por un canal oficial",
        "Reenviarlo a todos tus contactos para advertirles"
      ],
      answer: "Eliminarlo y, si tienes dudas, contactar al banco directamente por un canal oficial",
      explanation: "Los bancos NUNCA te pedirán tus datos por correo. Si te llega algo así, es phishing. ¡Borra y llama al banco si tienes dudas, pero no uses el enlace del correo!"
    },
    {
      question: "¿Qué es un 'malware'?",
      options: [
        "Un tipo de software para editar fotos",
        "Software diseñado para dañar, deshabilitar o acceder a sistemas sin autorización",
        "Un programa para organizar tus archivos",
        "Un dispositivo de hardware para mejorar la red"
      ],
      answer: "Software diseñado para dañar, deshabilitar o acceder a sistemas sin autorización",
      explanation: "Malware es un término general para software malicioso. Piensa en virus, troyanos, gusanos... todos quieren hacerte la vida imposible."
    },
    {
      question: "¿Por qué es importante mantener tu software actualizado?",
      options: [
        "Para tener las últimas funciones de moda",
        "Para corregir vulnerabilidades de seguridad y mejorar el rendimiento",
        "Para que tu computadora se vea más moderna",
        "No es importante, solo ocupa espacio"
      ],
      answer: "Para corregir vulnerabilidades de seguridad y mejorar el rendimiento",
      explanation: "Las actualizaciones no son solo para añadir emojis nuevos. A menudo, corrigen agujeros de seguridad que los atacantes podrían explotar. ¡Actualiza o llora!"
    },
    {
      question: "¿Qué es un 'ransomware'?",
      options: [
        "Un tipo de software para organizar tus finanzas",
        "Un programa que encripta tus archivos y exige un rescate para liberarlos",
        "Una herramienta para optimizar el rendimiento de tu PC",
        "Un juego de rol en línea"
      ],
      answer: "Un programa que encripta tus archivos y exige un rescate para liberarlos",
      explanation: "El ransomware es el secuestrador de tus datos. Encripta todo y te pide dinero para devolverte el acceso. ¡Haz copias de seguridad para reírte en su cara!"
    },
    {
      question: "¿Cuál es una buena práctica para navegar de forma segura?",
      options: [
        "Hacer clic en todos los anuncios emergentes",
        "Descargar archivos de sitios web desconocidos",
        "Usar una VPN (Red Privada Virtual) y evitar redes Wi-Fi públicas no seguras",
        "Compartir toda tu información personal en redes sociales"
      ],
      answer: "Usar una VPN (Red Privada Virtual) y evitar redes Wi-Fi públicas no seguras",
      explanation: "Las Wi-Fi públicas son como un chismoso: todo lo que haces puede ser visto. Una VPN te da privacidad. ¡Y no, no hagas clic en anuncios raros!"
    },
    {
      question: "¿Qué significa 'HTTPS' en la dirección de un sitio web?",
      options: [
        "HyperText Transfer Protocol Secure",
        "High-Tech Text Processing System",
        "Home Page Transfer Service",
        "Hyperlink Tracking Protocol Standard"
      ],
      answer: "HyperText Transfer Protocol Protocol Secure",
      explanation: "La 'S' es de 'Secure'. Significa que la conexión entre tu navegador y el sitio web está encriptada. ¡Busca siempre el candadito en la barra de direcciones!"
    },
    {
      question: "¿Qué es un 'firewall'?",
      options: [
        "Un muro de fuego literal",
        "Un sistema de seguridad que monitorea y controla el tráfico de red entrante y saliente",
        "Un programa para acelerar tu computadora",
        "Un tipo de antivirus"
      ],
      answer: "Un sistema de seguridad que monitorea y controla el tráfico de red entrante y saliente",
      explanation: "Un firewall es como el portero de tu red. Decide qué entra y qué sale, bloqueando lo sospechoso. ¡No lo desactives a menos que sepas lo que haces!"
    },
    {
      question: "¿Cuál de los siguientes NO es un buen consejo para crear una contraseña segura?",
      options: [
        "Usar una combinación de letras mayúsculas y minúsculas, números y símbolos",
        "Que sea larga (más de 12 caracteres)",
        "Usar tu fecha de nacimiento o el nombre de tu mascota",
        "No usar palabras de diccionario"
      ],
      answer: "Usar tu fecha de nacimiento o el nombre de tu mascota",
      explanation: "¡Vamos, que tu fecha de nacimiento es lo primero que intentan! Las contraseñas deben ser difíciles de adivinar y largas. ¡Sé creativo, no predecible!"
    },
    {
      question: "¿Qué es una 'copia de seguridad' (backup)?",
      options: [
        "Una copia extra de tu disco duro para venderla",
        "Una copia de tus datos importantes guardada en otro lugar para recuperarlos en caso de pérdida",
        "Un programa para limpiar tu computadora",
        "Un tipo de archivo comprimido"
      ],
      answer: "Una copia de tus datos importantes guardada en otro lugar para recuperarlos en caso de pérdida",
      explanation: "Las copias de seguridad son tu seguro de vida digital. Si algo le pasa a tus archivos originales (ransomware, disco duro roto), ¡tendrás una copia para restaurar!"
    },
    {
      question: "¿Qué es la 'ingeniería social'?",
      options: [
        "El estudio de cómo construir puentes",
        "La manipulación psicológica de personas para que realicen acciones o divulguen información confidencial",
        "Un tipo de red social para ingenieros",
        "El diseño de software para interactuar con humanos"
      ],
      answer: "La manipulación psicológica de personas para que realicen acciones o divulguen información confidencial",
      explanation: "Los hackers no siempre necesitan código. A veces, solo necesitan convencerte para que les des lo que quieren. ¡No confíes en extraños, ni en los que parecen no serlo!"
    },
    {
      question: "¿Qué es un 'ataque de denegación de servicio' (DoS)?",
      options: [
        "Un ataque que bloquea el acceso a un servicio o sitio web sobrecargándolo",
        "Un ataque que roba tus datos personales",
        "Un tipo de virus que borra tus archivos",
        "Un método para acelerar tu conexión a internet"
      ],
      answer: "Un ataque que bloquea el acceso a un servicio o sitio web sobrecargándolo",
      explanation: "Imagina que miles de personas intentan entrar a una tienda al mismo tiempo. Nadie puede entrar. Eso es un DoS, pero digitalmente. ¡Molesto, verdad?"
    },
    {
      question: "¿Cuál es el propósito principal de un antivirus?",
      options: [
        "Hacer tu computadora más rápida",
        "Detectar, prevenir y eliminar software malicioso",
        "Organizar tus archivos",
        "Navegar por internet de forma anónima"
      ],
      answer: "Detectar, prevenir y eliminar software malicioso",
      explanation: "Un antivirus es tu guardaespaldas digital. Busca y elimina amenazas para mantener tu sistema limpio. ¡No seas tacaño con tu seguridad!"
    },
  ],
  medium: [
    {
      question: "¿Qué es un 'troyano' en ciberseguridad?",
      options: [
        "Un caballo de madera gigante",
        "Un tipo de malware que se disfraza de software legítimo para engañar al usuario",
        "Un programa para optimizar el rendimiento de tu PC",
        "Un sistema de encriptación de datos"
      ],
      answer: "Un tipo de malware que se disfraza de software legítimo para engañar al usuario",
      explanation: "Como el caballo de Troya, parece inofensivo, pero esconde algo malicioso dentro. ¡Ten cuidado con lo que descargas!"
    },
    {
      question: "¿Qué es una 'vulnerabilidad'?",
      options: [
        "Un tipo de enfermedad",
        "Una debilidad en un sistema o software que puede ser explotada por un atacante",
        "Una característica de seguridad avanzada",
        "Un error de programación sin importancia"
      ],
      answer: "Una debilidad en un sistema o software que puede ser explotada por un atacante",
      explanation: "Las vulnerabilidades son los puntos débiles que los hackers buscan. Por eso es importante mantener todo actualizado y parcheado."
    },
    {
      question: "¿Qué es el 'spam'?",
      options: [
        "Un tipo de carne enlatada",
        "Correos electrónicos no solicitados, generalmente publicitarios o fraudulentos",
        "Un método de comunicación seguro",
        "Un tipo de red social"
      ],
      answer: "Correos electrónicos no solicitados, generalmente publicitarios o fraudulentos",
      explanation: "El spam es el correo basura de internet. La mayoría es inofensivo, pero algunos pueden contener phishing o malware. ¡A la papelera con ellos!"
    },
    {
      question: "¿Qué es un 'keylogger'?",
      options: [
        "Un programa para registrar las teclas que pulsas",
        "Un dispositivo para abrir cerraduras",
        "Un tipo de teclado ergonómico",
        "Un software para gestionar contraseñas"
      ],
      answer: "Un programa para registrar las teclas que pulsas",
      explanation: "Un keylogger registra todo lo que escribes, incluyendo tus contraseñas. ¡Por eso es importante tener un buen antivirus y no descargar cosas raras!"
    },
    {
      question: "¿Cuál es el riesgo de usar Wi-Fi públicas sin protección?",
      options: [
        "Que tu internet sea más lento",
        "Que tus datos puedan ser interceptados por otros usuarios malintencionados",
        "Que tu batería se agote más rápido",
        "Que no puedas acceder a ciertos sitios web"
      ],
      answer: "Que tus datos puedan ser interceptados por otros usuarios malintencionados",
      explanation: "Las redes Wi-Fi públicas son como hablar en voz alta en una plaza llena de gente. Cualquiera puede escuchar. ¡Usa una VPN!"
    },
    {
      question: "¿Qué es un 'exploit'?",
      options: [
        "Un tipo de juego de mesa",
        "Un software o código que aprovecha una vulnerabilidad en un sistema",
        "Una herramienta para optimizar el rendimiento de tu PC",
        "Un programa para crear animaciones"
      ],
      answer: "Un software o código que aprovecha una vulnerabilidad en un sistema",
      explanation: "Un exploit es la herramienta que usa un atacante para aprovechar una debilidad. Es como la llave maestra para una cerradura rota."
    },
    {
      question: "¿Qué es la 'autenticación biométrica'?",
      options: [
        "Un método de autenticación basado en características físicas únicas (huella dactilar, reconocimiento facial)",
        "Un tipo de contraseña muy larga",
        "Un sistema para medir tu ritmo cardíaco",
        "Una forma de verificar tu identidad con un documento"
      ],
      answer: "Un método de autenticación basado en características físicas únicas (huella dactilar, reconocimiento facial)",
      explanation: "Tu huella o tu cara son tu contraseña. Es cómodo, pero no infalible. ¡Siempre es bueno tener una contraseña de respaldo!"
    },
    {
      question: "¿Qué es un 'botnet'?",
      options: [
        "Una red de robots de juguete",
        "Una red de computadoras infectadas controladas por un atacante para realizar actividades maliciosas",
        "Un tipo de red social para programadores",
        "Un sistema de inteligencia artificial"
      ],
      answer: "Una red de computadoras infectadas controladas por un atacante para realizar actividades maliciosas",
      explanation: "Tu computadora podría ser parte de un ejército zombie digital sin que lo sepas. ¡Un botnet es una red de PCs 'zombies' usadas para ataques masivos!"
    },
    {
      question: "¿Qué es el 'cifrado' (encryption)?",
      options: [
        "Un método para hacer tus datos más pequeños",
        "El proceso de convertir información en un código para evitar el acceso no autorizado",
        "Una forma de organizar tus archivos",
        "Un tipo de compresión de datos"
      ],
      answer: "El proceso de convertir información en un código para evitar el acceso no autorizado",
      explanation: "El cifrado es como hablar en clave. Solo quien tiene la llave puede entender el mensaje. ¡Esencial para la privacidad!"
    },
    {
      question: "¿Qué es un 'certificado SSL/TLS'?",
      options: [
        "Un documento que garantiza la seguridad de un sitio web y la encriptación de la conexión",
        "Un permiso para usar internet",
        "Un tipo de licencia de software",
        "Un archivo para acelerar la carga de páginas"
      ],
      answer: "Un documento que garantiza la seguridad de un sitio web y la encriptación de la conexión",
      explanation: "Es el 'candadito' que ves en la barra de direcciones. Confirma que el sitio es quien dice ser y que tu conexión es segura. ¡Sin él, no confíes!"
    },
    {
      question: "¿Qué es un 'ataque de fuerza bruta'?",
      options: [
        "Un ataque físico a un servidor",
        "Un método para adivinar contraseñas probando todas las combinaciones posibles",
        "Un tipo de ataque de denegación de servicio",
        "Una técnica para romper firewalls"
      ],
      answer: "Un método para adivinar contraseñas probando todas las combinaciones posibles",
      explanation: "Es como intentar abrir una caja fuerte probando todos los números. Tarda, pero si tu contraseña es débil, ¡la encontrarán! Por eso, contraseñas largas y complejas."
    },
    {
      question: "¿Qué es un 'parche de seguridad'?",
      options: [
        "Un adhesivo para heridas",
        "Una actualización de software diseñada para corregir vulnerabilidades de seguridad",
        "Un programa para personalizar tu sistema operativo",
        "Un tipo de antivirus"
      ],
      answer: "Una actualización de software diseñada para corregir vulnerabilidades de seguridad",
      explanation: "Cuando un desarrollador encuentra un agujero de seguridad, lanza un parche para taparlo. ¡Instálalos siempre!"
    },
    {
      question: "¿Qué es el 'smishing'?",
      options: [
        "Phishing a través de SMS (mensajes de texto)",
        "Un tipo de ataque de red",
        "Una técnica para robar contraseñas de Wi-Fi",
        "Un juego de palabras"
      ],
      answer: "Phishing a través de SMS (mensajes de texto)",
      explanation: "Es el hermano del phishing, pero por mensaje de texto. Te envían un SMS falso para que hagas clic en un enlace malicioso. ¡Cuidado con los mensajes de números desconocidos!"
    },
    {
      question: "¿Qué es un 'rootkit'?",
      options: [
        "Un kit de herramientas para jardinería",
        "Un tipo de software malicioso diseñado para ocultar la presencia de otros programas maliciosos",
        "Un programa para gestionar archivos raíz",
        "Un sistema de recuperación de datos"
      ],
      answer: "Un tipo de software malicioso diseñado para ocultar la presencia de otros programas maliciosos",
      explanation: "Un rootkit es el ninja del malware. Se esconde tan bien que es difícil de detectar, permitiendo que otros programas maliciosos operen sin ser vistos."
    },
    {
      question: "¿Qué es la 'ingeniería inversa' en ciberseguridad?",
      options: [
        "El proceso de desarmar un dispositivo para ver cómo funciona",
        "El proceso de analizar un software o sistema para entender su funcionamiento y encontrar vulnerabilidades",
        "La creación de software desde cero",
        "El diseño de hardware"
      ],
      answer: "El proceso de analizar un software o sistema para entender su funcionamiento y encontrar vulnerabilidades",
      explanation: "Es como desarmar un reloj para ver cómo funciona. Los expertos en seguridad lo usan para encontrar fallos antes que los malos."
    },
  ],
  hard: [
    {
      question: "¿Qué es un 'zero-day exploit'?",
      options: [
        "Un exploit que se descubre y se usa el mismo día",
        "Un exploit para sistemas operativos muy antiguos",
        "Un exploit que no causa ningún daño",
        "Un exploit que solo funciona una vez al año"
      ],
      answer: "Un exploit que se descubre y se usa el mismo día",
      explanation: "Es una vulnerabilidad que se explota antes de que el desarrollador tenga tiempo de crear un parche. ¡Son los más peligrosos porque no hay defensa conocida aún!"
    },
    {
      question: "¿Qué es un 'VPN'?",
      options: [
        "Very Private Network",
        "Virtual Private Network",
        "Video Processing Node",
        "Volatile Public Network"
      ],
      answer: "Virtual Private Network",
      explanation: "Una VPN crea un túnel seguro y encriptado para tu conexión a internet, protegiendo tu privacidad y seguridad, especialmente en redes públicas."
    },
    {
      question: "¿Qué es el 'spoofing'?",
      options: [
        "Un tipo de broma",
        "La suplantación de identidad para engañar a un sistema o usuario",
        "Un método para acelerar la red",
        "Un software de edición de video"
      ],
      answer: "La suplantación de identidad para engañar a un sistema o usuario",
      explanation: "Es cuando alguien se hace pasar por otro (una IP, un correo, un número de teléfono) para engañarte. ¡No todo lo que ves es real!"
    },
    {
      question: "¿Qué es un 'gusano' (worm)?",
      options: [
        "Un animal pequeño",
        "Un tipo de malware que se replica y se propaga a través de redes sin intervención del usuario",
        "Un programa para limpiar tu disco duro",
        "Un software de diseño gráfico"
      ],
      answer: "Un tipo de malware que se replica y se propaga a través de redes sin intervención del usuario",
      explanation: "Los gusanos son como virus, pero más autónomos. Se propagan solos por la red, infectando computadoras sin que hagas nada. ¡Mantén tu firewall activo!"
    },
    {
      question: "¿Qué es la 'doble autenticación'?",
      options: [
        "Lo mismo que la autenticación de dos factores",
        "Un método para iniciar sesión dos veces seguidas",
        "Un sistema de seguridad obsoleto",
        "Una forma de compartir tu cuenta con otra persona"
      ],
      answer: "Lo mismo que la autenticación de dos factores",
      explanation: "Sí, son sinónimos. Ambos se refieren a esa capa extra de seguridad que te hace la vida más difícil a ti y mucho más difícil a los hackers. ¡Úsala!"
    },
    {
      question: "¿Qué es un 'pharming'?",
      options: [
        "Un tipo de agricultura digital",
        "Un ataque que redirige a los usuarios a sitios web falsos, incluso si escriben la dirección correcta",
        "Un software para gestionar granjas",
        "Un método para optimizar la velocidad de carga de páginas"
      ],
      answer: "Un ataque que redirige a los usuarios a sitios web falsos, incluso si escriben la dirección correcta",
      explanation: "Es como un phishing avanzado. Aunque escribas la dirección correcta, te desvía a un sitio falso. ¡Verifica siempre el certificado SSL y la URL!"
    },
    {
      question: "¿Qué es un 'sniffer'?",
      options: [
        "Un perro rastreador",
        "Una herramienta que intercepta y analiza el tráfico de red",
        "Un dispositivo para mejorar la señal Wi-Fi",
        "Un software para buscar archivos"
      ],
      answer: "Una herramienta que intercepta y analiza el tráfico de red",
      explanation: "Un sniffer 'huele' los paquetes de datos que viajan por la red. Puede ser usado para bien (diagnóstico) o para mal (robar información). ¡Por eso, HTTPS y VPN!"
    },
    {
      question: "¿Qué es la 'criptografía'?",
      options: [
        "El estudio de las criptas antiguas",
        "La ciencia de proteger la información mediante el uso de códigos",
        "Un tipo de arte digital",
        "El diseño de algoritmos complejos"
      ],
      answer: "La ciencia de proteger la información mediante el uso de códigos",
      explanation: "Es el arte y la ciencia de hacer que la información sea ilegible para quienes no deben verla. ¡Es la base de la seguridad digital!"
    },
    {
      question: "¿Qué es un 'exploit kit'?",
      options: [
        "Un kit de herramientas para exploradores",
        "Un conjunto de herramientas de software que automatizan la explotación de vulnerabilidades",
        "Un paquete de software para desarrolladores",
        "Un juego de construcción"
      ],
      answer: "Un conjunto de herramientas de software que automatizan la explotación de vulnerabilidades",
      explanation: "Es como un 'todo en uno' para los hackers. Contiene varias herramientas para encontrar y explotar vulnerabilidades automáticamente. ¡Por eso, actualiza tu software!"
    },
    {
      question: "¿Qué es un 'backdoor'?",
      options: [
        "Una puerta trasera en una casa",
        "Un método oculto para eludir la seguridad normal de un sistema",
        "Un tipo de software de respaldo",
        "Una función de depuración de software"
      ],
      answer: "Un método oculto para eludir la seguridad normal de un sistema",
      explanation: "Es una 'puerta trasera' secreta que permite a un atacante acceder a un sistema sin pasar por los controles de seguridad normales. ¡Muy conveniente para ellos, muy malo para ti!"
    },
    {
      question: "¿Qué es el 'carding'?",
      options: [
        "Un juego de cartas",
        "El uso fraudulento de tarjetas de crédito robadas",
        "Un método para organizar tarjetas de visita",
        "Un tipo de ataque de red"
      ],
      answer: "El uso fraudulento de tarjetas de crédito robadas",
      explanation: "Es el robo y uso de datos de tarjetas de crédito. ¡Compra solo en sitios seguros (HTTPS) y revisa tus extractos bancarios!"
    },
    {
      question: "¿Qué es un 'drive-by download'?",
      options: [
        "Descargar archivos mientras conduces",
        "Una descarga de software malicioso que ocurre sin tu consentimiento, simplemente por visitar un sitio web comprometido",
        "Un tipo de descarga rápida",
        "Descargar archivos desde un servicio en la nube"
      ],
      answer: "Una descarga de software malicioso que ocurre sin tu consentimiento, simplemente por visitar un sitio web comprometido",
      explanation: "Visitas una página y, ¡zas!, se descarga malware sin que hagas nada. Mantén tu navegador y plugins actualizados para evitarlo."
    },
    {
      question: "¿Qué es un 'hash' en ciberseguridad?",
      options: [
        "Un tipo de comida",
        "Una función matemática que convierte datos en una cadena de caracteres de longitud fija, usada para verificar la integridad de los datos",
        "Un tipo de encriptación reversible",
        "Un algoritmo para comprimir archivos"
      ],
      answer: "Una función matemática que convierte datos en una cadena de caracteres de longitud fija, usada para verificar la integridad de los datos",
      explanation: "Es como una huella digital única para tus datos. Si un solo bit cambia, el hash cambia completamente. ¡Ideal para verificar que un archivo no ha sido alterado!"
    },
    {
      question: "¿Qué es un 'honeypot'?",
      options: [
        "Un tarro de miel",
        "Un sistema de seguridad diseñado para atraer y atrapar a los atacantes, monitoreando sus actividades",
        "Un tipo de servidor web",
        "Un dispositivo de almacenamiento de datos"
      ],
      answer: "Un sistema de seguridad diseñado para atraer y atrapar a los atacantes, monitoreando sus actividades",
      explanation: "Es una trampa para hackers. Parece un sistema vulnerable, pero en realidad está diseñado para registrar todo lo que hacen los atacantes. ¡Dulce venganza!"
    },
    {
      question: "¿Qué es un 'man-in-the-middle attack' (MitM)?",
      options: [
        "Un ataque donde el atacante se interpone entre dos partes que se comunican para interceptar o modificar la información",
        "Un ataque que requiere la presencia física del atacante",
        "Un tipo de ataque de denegación de servicio",
        "Un ataque que solo afecta a los hombres"
      ],
      answer: "Un ataque donde el atacante se interpone entre dos partes que se comunican para interceptar o modificar la información",
      explanation: "Imagina que estás hablando con alguien, pero hay un tercero escuchando y cambiando lo que dices. Eso es un MitM. ¡Por eso, HTTPS y VPN son tus amigos!"
    },
  ]
};

const Quiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [difficulty, setDifficulty] = useState('easy');
  const [numQuestions, setNumQuestions] = useState(10);
  const [currentQuizQuestions, setCurrentQuizQuestions] = useState([]);

  useEffect(() => {
    if (quizStarted) {
      const shuffledQuestions = [...allQuizQuestions[difficulty]].sort(() => 0.5 - Math.random());
      setCurrentQuizQuestions(shuffledQuestions.slice(0, numQuestions));
      setCurrentQuestionIndex(0);
      setScore(0);
      setSelectedOption(null);
      setShowExplanation(false);
      setQuizCompleted(false);
    }
  }, [quizStarted, difficulty, numQuestions]);

  const currentQuestion = currentQuizQuestions[currentQuestionIndex];

  const handleOptionClick = (option) => {
    if (showExplanation) return; // Prevent multiple clicks
    setSelectedOption(option);
    setShowExplanation(true);
    if (option === currentQuestion.answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentQuestionIndex < currentQuizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setQuizStarted(false);
    setDifficulty('easy');
    setNumQuestions(10);
  };

  const handleStartQuiz = () => {
    setQuizStarted(true);
  };

  const getOptionClass = (option) => {
    if (!showExplanation) return 'hover:bg-blue-100';
    if (option === currentQuestion.answer) return 'bg-green-200 border-green-500';
    if (option === selectedOption) return 'bg-red-200 border-red-500';
    return 'bg-gray-100';
  };

  if (!quizStarted) {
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
          <h2 className="text-4xl font-extrabold text-gray-800 mb-6">Configura tu Quiz</h2>
          <div className="mb-6">
            <label htmlFor="difficulty" className="block text-lg font-medium text-gray-700 mb-2">Dificultad:</label>
            <select
              id="difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg text-gray-800 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="easy">Fácil</option>
              <option value="medium">Medio</option>
              <option value="hard">Difícil</option>
            </select>
          </div>
          <div className="mb-8">
            <label htmlFor="numQuestions" className="block text-lg font-medium text-gray-700 mb-2">Número de Preguntas:</label>
            <input
              type="number"
              id="numQuestions"
              value={numQuestions}
              onChange={(e) => setNumQuestions(Math.max(1, Math.min(e.target.value, allQuizQuestions[difficulty].length)))}
              min="1"
              max={allQuizQuestions[difficulty].length}
              className="w-full p-3 border border-gray-300 rounded-lg text-gray-800 focus:ring-blue-500 focus:border-blue-500"
            />
            <p className="text-sm text-gray-500 mt-1">Máximo: {allQuizQuestions[difficulty].length} preguntas para esta dificultad.</p>
          </div>
          <motion.button
            onClick={handleStartQuiz}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Settings className="w-6 h-6 mr-3" />
            Empezar Quiz
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  if (quizCompleted) {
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
          <h2 className="text-4xl font-extrabold text-gray-800 mb-6">¡Quiz Completado!</h2>
          <p className="text-2xl text-gray-700 mb-8">
            Tu puntuación: <span className="font-bold text-blue-600">{score}</span> de <span className="font-bold text-purple-600">{currentQuizQuestions.length}</span>
          </p>
          <motion.button
            onClick={handleRestartQuiz}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RefreshCw className="w-6 h-6 mr-3" />
            Volver a Configurar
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
        <p className="text-xl text-gray-700">Cargando preguntas...</p>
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
            Pregunta {currentQuestionIndex + 1} de {currentQuizQuestions.length}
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

            <div className="space-y-4 mb-8">
              {currentQuestion.options.map((option, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleOptionClick(option)}
                  disabled={showExplanation}
                  className={`w-full text-left px-6 py-4 rounded-xl border-2 font-medium text-lg transition-all duration-300 flex items-center gap-3 ${getOptionClass(option)}`}
                  whileHover={{ scale: showExplanation ? 1 : 1.02 }}
                  whileTap={{ scale: showExplanation ? 1 : 0.98 }}
                >
                  {showExplanation && (
                    option === currentQuestion.answer ? (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    ) : option === selectedOption ? (
                      <XCircle className="w-6 h-6 text-red-600" />
                    ) : (
                      <HelpCircle className="w-6 h-6 text-gray-400" />
                    )
                  )}
                  {!showExplanation && <HelpCircle className="w-6 h-6 text-blue-500" />}
                  {option}
                </motion.button>
              ))}
            </div>

            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-blue-50 border-l-4 border-blue-500 text-blue-800 p-4 rounded-lg mb-8"
              >
                <p className="font-semibold mb-2">Explicación:</p>
                <p>{currentQuestion.explanation}</p>
              </motion.div>
            )}

            <motion.button
              onClick={handleNextQuestion}
              disabled={!showExplanation}
              className={`w-full px-8 py-4 rounded-xl text-lg font-semibold shadow-lg transition-all duration-300 flex items-center justify-center ${
                showExplanation
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-xl hover:scale-105'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              whileHover={{ scale: showExplanation ? 1.05 : 1 }}
              whileTap={{ scale: showExplanation ? 0.95 : 1 }}
            >
              Siguiente Pregunta
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Quiz;