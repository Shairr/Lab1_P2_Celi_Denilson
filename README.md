# La Encuesta · Laboratorios 1 y 2 (Componentes, Eventos y Estado en React)

Aplicación web construida con **React** y **Vite** para los **Laboratorios 1 y 2** de la Unidad 2 (Segundo Parcial) de **Programación Integrativa de Componentes Web** en la Universidad de las Fuerzas Armadas **ESPE**. Implementa **La Encuesta de la clase** con sus tres pantallas (**Registro**, **Preguntas** y **Administración**), aplicando *Component-Driven Development*, paso de datos por `props`, composición con `children`, manejo de eventos (`onChange` y `onClick`), estado único con `useState` en `App`, `Panel` reutilizable con `useId` y accesibilidad verificable con DevTools y React Developer Tools.

## Contenido

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Requisitos](#requisitos)
- [Instalación y uso](#instalación-y-uso)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Componentes](#componentes)
- [Flujo de datos y estado](#flujo-de-datos-y-estado)
- [Semántica y accesibilidad](#semántica-y-accesibilidad)
- [Declaración de uso de IA](#declaración-de-uso-de-ia)
- [Estado actual y siguientes pasos](#estado-actual-y-siguientes-pasos)

## Características

- Interfaz dividida en **8 componentes** de React en `src/components/`, un componente por archivo con `export default` y nombres en `PascalCase`.
- Datos de prueba aislados en `src/data/questions.js`; ningún componente hijo lee `questions` directamente: los datos bajan por `props` desde `App.jsx`.
- **Eventos (03-08):** cada `ChoiceOption` y `TextAnswer` notifica cambios mediante `onChange`, y el botón `<button type="button">` «Borrar mis respuestas» usa `onClick`; ningún manejador lleva paréntesis en el JSX.
- **Estado y dato derivado (03-09):** las respuestas se almacenan con `useState({})` en `App`, el contador de preguntas respondidas se calcula en cada render (dato derivado, sin segundo `useState`), `Header` anuncia el progreso en un `<p aria-live="polite">` y el botón se deshabilita si no hay respuestas.
- **Elevación de estado (03-10):** `App` es el único dueño de `answers`; los datos bajan como `checked` y `value`, los eventos suben por `onAnswer(questionId, value)` y el estado se reemplaza de forma inmutable con *spread* (`setAnswers((prev) => ({ ...prev, [questionId]: value }))`).
- **Contenedor reutilizable (03-11):** `Panel` recibe solo `title` y `children` y genera su identificador único con `useId()` para enlazar `<section aria-labelledby>` con `<h2>`.
- **Reconciler y DevTools (03-12 y 03-13):** arquitectura verificable en las pestañas *Elements*, *Accessibility* y *Components* de React Developer Tools sin errores ni advertencias en consola.

## Tecnologías

| Herramienta | Versión | Uso |
| ----------- | ------- | --- |
| [React](https://react.dev/) | `^19.3.1` | Componentes funcionales, JSX, `props`, `children`, `useState` y `useId` |
| [Vite](https://vite.dev/) | `^8.4.0` | Servidor de desarrollo con recarga en caliente y build |
| [Oxlint](https://oxc.rs/) | `^1.94.0` | Verificación estática de código JavaScript y JSX |
| JavaScript (ES Modules) | — | Lógica de componentes y datos de la encuesta |

## Requisitos

- **Node.js** 22 LTS (o superior compatible con Vite 8).
- **npm** 10+.
- Extensión **React Developer Tools** en el navegador (para inspeccionar el árbol *Components* y el *State* de `App`).

## Instalación y uso

```bash
# 1. Clonar el repositorio
git clone https://github.com/Shairr/Lab1_P2_Celi_Denilson.git
cd Lab1_P2_Celi_Denilson

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo
npm run dev
```

Vite mostrará la URL local (por defecto `http://localhost:5173/`).

### Scripts

| Comando | Descripción |
| ------- | ----------- |
| `npm run dev` | Inicia el servidor de desarrollo con recarga en caliente. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run lint` | Ejecuta el linter sobre el código fuente del proyecto. |
| `npm run preview` | Sirve localmente el resultado del build. |

## Estructura del proyecto

```text
Lab1_P2_Celi_Denilson/
├── index.html                        # Punto de entrada HTML (lang="es")
├── package.json                      # Dependencias y scripts de npm
├── vite.config.js                    # Configuración de Vite con plugin de React
├── README.md                         # Documentación de los laboratorios y declaración de IA
└── src/
    ├── main.jsx                      # Monta <App /> dentro de <StrictMode> en #root
    ├── App.jsx                       # Componente raíz: dueño de answers y composición con Panel
    ├── index.css                     # Variables CSS y estilos base accesibles
    ├── data/
    │   └── questions.js              # 3 preguntas de prueba (export default)
    └── components/
        ├── Header.jsx                # Encabezado con progreso dinámico (aria-live="polite")
        ├── Footer.jsx                # Pie de página institucional
        ├── Panel.jsx                 # Contenedor reutilizable (title, children y useId)
        ├── RegisterForm.jsx          # Formulario de registro (nombre, correo y carrera)
        ├── QuestionCard.jsx          # Tarjeta de pregunta (<fieldset>, <legend>, formatProgress)
        ├── ChoiceOption.jsx          # Opción radio controlada (checked y onAnswer)
        ├── TextAnswer.jsx            # Campo textarea controlado (value y onAnswer)
        └── AdminQuestionForm.jsx     # Formulario para registrar nuevas preguntas
```

## Componentes

| Componente | Archivo | Recibe (`props`) | Qué muestra / hace |
| ---------- | ------- | ---------------- | ------------------ |
| `Header` | `src/components/Header.jsx` | `answered`, `total` | `<header>` con título, subtítulo y `<p aria-live="polite">Respondiste {answered} de {total} preguntas</p>`. |
| `Footer` | `src/components/Footer.jsx` | — | `<footer>` con el pie de página de la aplicación. |
| `Panel` | `src/components/Panel.jsx` | `title`, `children` | `<section className="panel">` enlazada mediante `useId()` a su `<h2>` y el contenido recibido en `children`. |
| `RegisterForm` | `src/components/RegisterForm.jsx` | — | Formulario de registro con Nombre, Correo (con ayuda por `aria-describedby`) y Carrera, con `label` + `htmlFor`. |
| `QuestionCard` | `src/components/QuestionCard.jsx` | `question`, `number`, `total`, `children` | `<fieldset>` con `<legend>`, indicador de progreso generado por la función pura `formatProgress` y sus opciones en `children`. |
| `ChoiceOption` | `src/components/ChoiceOption.jsx` | `questionId`, `option`, `checked`, `onAnswer` | Radio controlado con `checked`, `id` único derivado de los datos y `onChange` que llama a `onAnswer(questionId, option.value)`. |
| `TextAnswer` | `src/components/TextAnswer.jsx` | `questionId`, `value`, `onAnswer` | `<textarea>` controlado con `value`, `label` + `htmlFor` y `onChange` que llama a `onAnswer(questionId, event.target.value)`. |
| `AdminQuestionForm` | `src/components/AdminQuestionForm.jsx` | — | Formulario con texto de pregunta, tipo, opciones (una por línea), casilla obligatoria y botón «Agregar pregunta». |

## Flujo de datos y estado

- **Dueño único del estado (`App.jsx`):** `const [answers, setAnswers] = useState({})` guarda un objeto `{ [questionId]: valor }` (por ejemplo, `{ 1: "2to5", 2: "lit", 3: "Una app de tareas" }`).
- **Progreso derivado:** `answeredCount` se calcula a partir de `answers` en cada render filtrando valores no vacíos, evitando duplicar estado.
- **Los datos bajan por `props`:**
  - `Header` recibe `answered={answeredCount}` y `total={questions.length}`.
  - Cada `ChoiceOption` recibe `checked={answers[question.id] === option.value}`.
  - `TextAnswer` recibe `value={answers[question.id] ?? ""}`.
- **Los eventos suben por funciones:**
  - `ChoiceOption` y `TextAnswer` invocan `onAnswer(questionId, value)` en su `onChange`.
  - `App` actualiza el estado de forma inmutable: `setAnswers((prev) => ({ ...prev, [questionId]: value }))`.
  - El botón «Borrar mis respuestas» invoca `handleClear` (`setAnswers({})`), limpiando las selecciones, el texto y regresando el contador a `0`.

## Semántica y accesibilidad

- **Regiones (landmarks):** `<header>`, `<main>`, tres `<section>` (una por cada `<Panel>`) y `<footer>`.
- **Identificadores generados con `useId()`:** cada instancia de `Panel` genera un `titleId` único para vincular `aria-labelledby={titleId}` y `<h2 id={titleId}>`, sin `id` escritos a mano ni colisiones.
- **Etiquetas y nombres accesibles:** todos los campos enlazan `label` + `htmlFor` hacia un `id` único.
- **Región en vivo (`aria-live="polite"`):** el contador del encabezado anuncia automáticamente al lector de pantalla cuántas preguntas se han respondido.
- **Descripciones accesibles (`aria-describedby`):** el correo apunta a `email-hint` y cada `<fieldset>` de `QuestionCard` apunta a `question-${question.id}-progress`.
- **Foco y contraste:** `src/index.css` define variables de color con alto contraste, estilo diferenciado para botones deshabilitados y contorno `:focus-visible`.

## Declaración de uso de IA

En el desarrollo de los Laboratorios 1 y 2 se utilizó un asistente de inteligencia artificial (Google Antigravity) como apoyo estructurado:

- **Laboratorio 1 (02-08 a 03-07):** se solicitó la estructuración inicial del proyecto con Vite + React, los 8 componentes base en `src/components/`, los datos en `src/data/questions.js`, la composición con `children`, estilos base accesibles y la plantilla inicial del `README.md`. Se verificó manualmente el nombrado en `PascalCase`, el paso de datos por `props`, las rutas con `./` y la consola limpia.
- **Laboratorio 2 (03-08 a 03-13):** se solicitó guiar e implementar paso a paso, con un commit por sección del libro *React sin magia*, los manejadores `onChange` y `onClick` (`03-08`), el estado con `useState` y progreso `aria-live` en `Header` (`03-09`), la elevación del estado `answers` a `App` con `checked`/`value`/`onAnswer` y reemplazo inmutable con *spread* (`03-10`), la refactorización de `Panel` con `useId` (`03-11`) y la actualización del `README.md`. Se revisó cada sección en código y en el navegador comprobando que ningún manejador lleve paréntesis en JSX, que no existan mutaciones ni `id` fijos en `Panel`, y que `npm run lint` y `npm run build` terminen sin errores ni avisos.

## Estado actual y siguientes pasos

En esta etapa (**Laboratorio 2**), la encuesta responde en vivo a las selecciones y escritura del usuario, actualiza el progreso en el encabezado y permite borrar todas las respuestas, manteniendo aún las opciones escritas a mano sin `map` ni enrutamiento. En las siguientes secciones del libro (capítulo 04 en adelante) se incorporarán listas dinámicas con `map`/`key`, filtrado, formulario `/admin` funcional, rutas y despliegue.

---

**Denilson Shair Celi Montaño** — Programación Integrativa de Componentes Web (ESPE, Segundo Parcial).
