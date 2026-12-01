const questions = [
  {
    id: 1,
    text: "¿Cuántas horas a la semana programas fuera de clase?",
    type: "single",
    required: true,
    options: [
      { value: "lt2", label: "Menos de 2" },
      { value: "2to5", label: "De 2 a 5" },
      { value: "gt5", label: "Más de 5" },
    ],
  },
  {
    id: 2,
    text: "¿Qué tema de la Unidad 1 te sirvió más?",
    type: "single",
    required: true,
    options: [
      { value: "custom-elements", label: "Custom Elements" },
      { value: "shadow-dom", label: "Shadow DOM" },
      { value: "lit", label: "Lit" },
    ],
  },
  {
    id: 3,
    text: "¿Qué te gustaría construir con React?",
    type: "text",
    required: false,
    options: [],
  },
];

export default questions;
