export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number; // 0 for A, 1 for B, 2 for C, 3 for D
  type?: 'numerical' | 'conceptual';
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "¿Qué es una aflatoxina?",
    options: [
      "Un tipo de vitamina presente en cereales",
      "Una toxina producida por ciertos hongos",
      "Una bacteria utilizada en fermentación",
      "Un conservador artificial"
    ],
    correctAnswer: 1 // B
  },
  {
    id: 2,
    text: "¿Qué microorganismos producen principalmente aflatoxinas?",
    options: [
      "Salmonella y Shigella",
      "Penicillium y Rhizopus",
      "Aspergillus flavus y Aspergillus parasiticus",
      "Lactobacillus y Bacillus"
    ],
    correctAnswer: 2 // C
  },
  {
    id: 3,
    text: "¿Cuál de los siguientes alimentos tiene mayor riesgo de contaminación por aflatoxinas?",
    options: [
      "Leche pasteurizada",
      "Manzana fresca",
      "Maíz y cacahuate almacenados",
      "Carne congelada"
    ],
    correctAnswer: 2 // C
  },
  {
    id: 4,
    text: "¿Qué método se utiliza frecuentemente para detectar aflatoxinas en laboratorio?",
    options: [
      "Filtración simple",
      "Cromatografía",
      "Decantación",
      "Evaporación"
    ],
    correctAnswer: 1 // B
  },
  {
    id: 5,
    text: "¿Qué efecto pueden causar las aflatoxinas en la salud humana?",
    options: [
      "Mejorar la digestión",
      "Aumentar vitaminas",
      "Daño hepático y riesgo de cáncer",
      "Incrementar masa muscular"
    ],
    correctAnswer: 2 // C
  },
  {
    id: 6,
    text: "¿Cuál de los siguientes factores favorece la descomposición de alimentos?",
    options: [
      "Baja humedad",
      "Refrigeración constante",
      "Temperaturas cálidas y humedad alta",
      "Empaque hermético al vacío"
    ],
    correctAnswer: 2 // C
  },
  {
    id: 7,
    text: "¿Qué microorganismos participan principalmente en la descomposición de alimentos?",
    options: [
      "Hongos, bacterias y levaduras",
      "Protozoarios únicamente",
      "Virus exclusivamente",
      "Algas microscópicas"
    ],
    correctAnswer: 0 // A
  },
  {
    id: 8,
    text: "¿Qué significa el sistema PEPS?",
    options: [
      "Primero en entrar, primero en salir",
      "Producto especial para sanitización",
      "Proceso estándar de protección sanitaria",
      "Primer empaque, primer servicio"
    ],
    correctAnswer: 0 // A
  },
  {
    id: 9,
    text: "¿Cuál es el objetivo principal del sistema PEPS?",
    options: [
      "Reducir el tamaño del almacén",
      "Evitar desperdicios y caducidad",
      "Incrementar producción",
      "Disminuir humedad ambiental"
    ],
    correctAnswer: 1 // B
  },
  {
    id: 10,
    text: "¿Qué condiciones favorecen el crecimiento de hongos en alimentos?",
    options: [
      "Baja humedad y congelación",
      "Ambientes secos y fríos",
      "Humedad, temperatura adecuada y materia orgánica",
      "Luz ultravioleta intensa"
    ],
    correctAnswer: 2 // C
  },
  {
    id: 11,
    text: "¿Cuál de los siguientes alimentos suele desarrollar hongos con facilidad?",
    options: [
      "Sal refinada",
      "Pan almacenado húmedo",
      "Azúcar seca",
      "Agua destilada"
    ],
    correctAnswer: 1 // B
  },
  {
    id: 12,
    text: "¿Qué es una enzima?",
    options: [
      "Un mineral esencial",
      "Un tipo de azúcar",
      "Una proteína que acelera reacciones químicas",
      "Un microorganismo patógeno"
    ],
    correctAnswer: 2 // C
  },
  {
    id: 13,
    text: "¿Cuál es la función principal de las enzimas en los alimentos?",
    options: [
      "Cambiar el color de los empaques",
      "Acelerar reacciones químicas y biológicas",
      "Eliminar microorganismos automáticamente",
      "Aumentar la temperatura del alimento"
    ],
    correctAnswer: 1 // B
  },
  {
    id: 14,
    text: "¿Qué mide la actividad ureásica?",
    options: [
      "La cantidad de glucosa en alimentos",
      "La capacidad de degradar urea",
      "El contenido de grasas saturadas",
      "El nivel de humedad ambiental"
    ],
    correctAnswer: 1 // B
  },
  {
    id: 15,
    text: "¿En qué producto suele analizarse la actividad ureásica?",
    options: [
      "Harina de soya",
      "Agua potable",
      "Refrescos carbonatados",
      "Mermeladas"
    ],
    correctAnswer: 0 // A
  },
  {
    id: 16,
    text: "¿Cuál es la temperatura recomendada de refrigeración para alimentos?",
    options: [
      "20 °C",
      "15 °C",
      "Entre 2 °C y 8 °C",
      "10 °C y 15 °C"
    ],
    correctAnswer: 2 // C
  },
  {
    id: 17,
    text: "¿Cuál es la temperatura típica de congelación para conservación de alimentos?",
    options: [
      "5 °C",
      "-18 °C",
      "8 °C",
      "-2 °C"
    ],
    correctAnswer: 1 // B
  },
  {
    id: 18,
    text: "¿Qué ocurre con los microorganismos durante la congelación?",
    options: [
      "Todos mueren inmediatamente",
      "Aumentan su reproducción",
      "Su crecimiento se detiene o disminuye considerablemente",
      "Se convierten en enzimas"
    ],
    correctAnswer: 2 // C
  },
  {
    id: 19,
    text: "¿Cuál de los siguientes factores ayuda a prevenir el crecimiento microbiano?",
    options: [
      "Humedad alta",
      "Temperatura ambiente constante",
      "Refrigeración adecuada",
      "Exposición prolongada al sol"
    ],
    correctAnswer: 2 // C
  },
  {
    id: 20,
    text: "¿Por qué es importante el análisis microbiológico y químico en alimentos?",
    options: [
      "Solo para mejorar el sabor",
      "Para aumentar el peso del producto",
      "Para garantizar inocuidad y calidad",
      "Para cambiar el color natural del alimento"
    ],
    correctAnswer: 2 // C
  },
  {
    id: 21,
    text: "¿Qué se define como 'fauna nociva' en el contexto de la inocuidad de alimentos?",
    options: [
      "Maleza y plantas silvestres que crecen alrededor de un almacén",
      "Especies animales (como insectos o roedores) capaces de transmitir enfermedades y contaminar alimentos",
      "Microorganismos microscópicos beneficiosos para la digestión",
      "Mascotas domésticas permitidas en las áreas de preparación de alimentos"
    ],
    correctAnswer: 1 // B
  }
];
