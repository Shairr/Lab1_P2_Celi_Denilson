# Laboratorio 1 · La Encuesta con componentes, props y children

Aplicación web construida con **React** y **Vite** para la práctica de **Laboratorio 1** de la Unidad 2 (Segundo Parcial) de **Programación Integrativa de Componentes Web** en la Universidad de las Fuerzas Armadas **ESPE**. Implementa la interfaz de **La Encuesta de la clase** con sus tres pantallas apiladas (**Registro**, **Preguntas** y **Administración**) aplicando *Component-Driven Development*, paso de datos por `props`, composición mediante `children`, funciones puras y marcado semántico accesible con atributos ARIA.

## Contenido

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Requisitos](#requisitos)
- [Instalación y uso](#instalación-y-uso)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Componentes](#componentes)
- [Semántica y accesibilidad](#semántica-y-accesibilidad)
- [Declaración de uso de IA](#declaración-de-uso-de-ia)
- [Estado actual y siguientes pasos](#estado-actual-y-siguientes-pasos)

## Características

- Interfaz dividida en **8 componentes** de React en `src/components/`, un componente por archivo con `export default` y nombres en `PascalCase`.
- Datos de prueba aislados en `src/data/questions.js`; ningún componente lee `questions` directamente desde su interior: todos los datos bajan por `props` desde `App.jsx`.
- Función pura `formatProgress(number, total)` en `QuestionCard.jsx` para mostrar el progreso (`Pregunta 1 de 3`).
- Composición desacoplada con `children`: `Panel` agrupa cada pantalla sin conocer su contenido y `QuestionCard` recibe tanto `ChoiceOption` como `TextAnswer` como hijos.
- Marcado HTML semántico (`<header>`, `<main>`, `<section>`, `<fieldset>`, `<legend>`, `<footer>`) y accesibilidad verificable en DevTools (`label` + `htmlFor`, `aria-labelledby`, `aria-describedby`, foco visible).
- Rutas de importación relativas con `./` y mayúsculas exactas compatibles con sistemas Linux.
- Consola limpia, sin errores ni avisos de React (sin `map`, estado ni rutas en esta etapa).

## Tecnologías

| Herramienta | Versión | Uso |
| ----------- | ------- | --- |
| [React](https://react.dev/) | `^19.3.1` | Componentes funcionales, JSX, `props` y `children` |
| [Vite](https://vite.dev/) | `^8.4.0` | Servidor de desarrollo con recarga en caliente y build |
| [Oxlint](https://oxc.rs/) | `^1.94.0` | Verificación estática de código JavaScript y JSX |
| JavaScript (ES Modules) | — | Lógica de componentes y datos de la encuesta |

## Requisitos

- **Node.js** 22 LTS (o superior compatible con Vite 8).
- **npm** 10+.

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
├── README.md                         # Documentación del laboratorio y declaración de IA
└── src/
    ├── main.jsx                      # Monta <App /> dentro de <StrictMode> en #root
    ├── App.jsx                       # Componente raíz: apila las 3 pantallas dentro de Panel
    ├── index.css                     # Variables CSS y estilos base accesibles
    ├── data/
    │   └── questions.js              # 3 preguntas de prueba (export default)
    └── components/
        ├── Header.jsx                # Encabezado semántico con título de la app
        ├── Footer.jsx                # Pie de página institucional
        ├── Panel.jsx                 # Contenedor reutilizable (<section> + <h2> + children)
        ├── RegisterForm.jsx          # Formulario de registro (nombre, correo y carrera)
        ├── QuestionCard.jsx          # Tarjeta de pregunta (<fieldset>, <legend>, formatProgress)
        ├── ChoiceOption.jsx          # Opción de respuesta de selección única (radio)
        ├── TextAnswer.jsx            # Campo de respuesta abierta (<textarea> accesible)
        └── AdminQuestionForm.jsx     # Formulario para registrar nuevas preguntas
```

## Componentes

| Componente | Archivo | Recibe (`props`) | Qué muestra |
| ---------- | ------- | ---------------- | ----------- |
| `Header` | `src/components/Header.jsx` | — | `<header>` con el título de la aplicación (`<h1>`) y subtítulo de la materia. |
| `Footer` | `src/components/Footer.jsx` | — | `<footer>` con el pie de página de la aplicación. |
| `Panel` | `src/components/Panel.jsx` | `id`, `title`, `children` | Una `<section className="panel">` enlazada por `aria-labelledby` a su `<h2>` y el contenido recibido en `children`. |
| `RegisterForm` | `src/components/RegisterForm.jsx` | — | Formulario de registro con Nombre, Correo (con ayuda por `aria-describedby`) y Carrera, cada uno con `label` + `htmlFor`. |
| `QuestionCard` | `src/components/QuestionCard.jsx` | `question`, `number`, `total`, `children` | `<fieldset>` con `<legend>`, indicador de progreso generado por la función pura `formatProgress` y sus opciones en `children`. |
| `ChoiceOption` | `src/components/ChoiceOption.jsx` | `questionId`, `option` | Un `<input type="radio">` agrupado por pregunta con su `<label htmlFor>` y `id` único derivado de los datos. |
| `TextAnswer` | `src/components/TextAnswer.jsx` | `questionId` | Un `<textarea>` con etiqueta visible (`label` + `htmlFor`) que le otorga nombre accesible. |
| `AdminQuestionForm` | `src/components/AdminQuestionForm.jsx` | — | Formulario con texto de pregunta, tipo, opciones (una por línea), casilla de obligatoria y botón «Agregar pregunta». |

### Ejemplo de composición en `App.jsx`

```jsx
<Panel id="survey" title="Preguntas">
  <QuestionCard question={questions[0]} number={1} total={questions.length}>
    <ChoiceOption questionId={questions[0].id} option={questions[0].options[0]} />
    <ChoiceOption questionId={questions[0].id} option={questions[0].options[1]} />
    <ChoiceOption questionId={questions[0].id} option={questions[0].options[2]} />
  </QuestionCard>

  <QuestionCard question={questions[2]} number={3} total={questions.length}>
    <TextAnswer questionId={questions[2].id} />
  </QuestionCard>
</Panel>
```

## Semántica y accesibilidad

- **Regiones (landmarks):** la aplicación usa `<header>`, `<main>`, tres `<section>` (una por cada `<Panel>`) y `<footer>`.
- **Encabezados jerárquicos:** `<h1>` en `Header` y `<h2>` en cada `Panel`, referenciados con `aria-labelledby={`${id}-title`}`.
- **Etiquetas y nombres accesibles:** todos los campos de `RegisterForm`, `ChoiceOption`, `TextAnswer` y `AdminQuestionForm` enlazan `label` con `htmlFor` hacia un `id` único derivado del campo o del dato. Al hacer clic en cualquier etiqueta, el foco pasa al control correspondiente.
- **Descripciones accesibles (`aria-describedby`):**
  - El campo de correo de `RegisterForm` apunta a `id="email-hint"` (*«Usa tu correo institucional.»*).
  - Cada `<fieldset>` de `QuestionCard` apunta a `id={`question-${question.id}-progress`}` (*«Pregunta 1 de 3»*, etc.).
- **Foco y contraste:** `src/index.css` define variables de color con contraste alto y contorno `:focus-visible` para navegación con teclado (`Tab`).

## Declaración de uso de IA

En el desarrollo de este laboratorio se utilizó un asistente de inteligencia artificial (Google Antigravity) como apoyo estructurado:

- **Qué se pidió:** crear la estructura del proyecto Vite + React siguiendo el libro *React sin magia* (secciones 02-08 a 03-07), las diapositivas de la Unidad 2 y el proyecto de referencia de clase (`HELADERIA`); redactar los 8 componentes solicitados en `src/components/`, componer las tres pantallas en `App.jsx`, proponer estilos base accesibles en `src/index.css` y estructurar el `README.md` tomando como referencia la plantilla del repositorio `Componentes-Lit-G3`.
- **Qué se revisó y ajustó:** se verificó que los 8 nombres de componentes y archivos coincidan exactamente en `PascalCase` con la guía del laboratorio, que los datos de `src/data/questions.js` lleguen exclusivamente por `props` sin usar `useState` ni `map` todavía, que `Panel` y `QuestionCard` utilicen `children`, que todas las etiquetas usen `htmlFor` con `id` únicos, que `index.html` no genere errores 404 de favicon y que el proyecto compile sin errores ni avisos en la consola ni en el linter.

## Estado actual y siguientes pasos

En esta primera etapa (**Laboratorio 1**), los formularios se muestran y son accesibles pero todavía **no guardan estado ni manejan eventos**, y las tres pantallas se renderizan apiladas en `App.jsx` sin `map` ni enrutamiento. En el **Laboratorio 2** (secciones 03-08 a 03-13 del libro) se incorporarán sobre este mismo repositorio:

- Manejo de eventos (`onChange` y `onClick`) y estado con `useState` en `App`.
- Flujo de datos descendente (`props`) y eventos ascendentes (`onAnswer`).
- Refactorización de `Panel` con el hook `useId`.
- Inspección del árbol y del estado en React Developer Tools.

---

**Denilson Shair Celi Montaño** — Programación Integrativa de Componentes Web (ESPE, Segundo Parcial).
