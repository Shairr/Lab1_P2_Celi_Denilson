const formatProgress = (number, total) => `Pregunta ${number} de ${total}`;

const QuestionCard = ({ question, number, total, children }) => (
  <fieldset
    className="question-card"
    aria-describedby={`question-${question.id}-progress`}
  >
    <legend>
      {question.text}
      {question.required ? " *" : ""}
    </legend>
    <p id={`question-${question.id}-progress`} className="question-progress">
      {formatProgress(number, total)}
    </p>
    {children}
  </fieldset>
);

export default QuestionCard;
