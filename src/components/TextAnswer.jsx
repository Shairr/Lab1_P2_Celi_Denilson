const TextAnswer = ({ questionId, value, onAnswer }) => {
  const textareaId = `question-${questionId}-answer`;

  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <div className="text-answer">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea
        id={textareaId}
        name={`question-${questionId}`}
        rows={4}
        placeholder="Escribe tu respuesta aquí..."
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

export default TextAnswer;
