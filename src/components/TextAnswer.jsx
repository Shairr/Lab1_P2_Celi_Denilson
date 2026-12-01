const TextAnswer = ({ questionId }) => {
  const textareaId = `question-${questionId}-answer`;

  return (
    <div className="text-answer">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea
        id={textareaId}
        name={`question-${questionId}`}
        rows={4}
        placeholder="Escribe tu respuesta aquí..."
      />
    </div>
  );
};

export default TextAnswer;
