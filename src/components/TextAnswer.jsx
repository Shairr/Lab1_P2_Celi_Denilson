import { useState } from "react";

const TextAnswer = ({ questionId }) => {
  const textareaId = `question-${questionId}-answer`;
  const [text, setText] = useState("");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="text-answer">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea
        id={textareaId}
        name={`question-${questionId}`}
        rows={4}
        placeholder="Escribe tu respuesta aquí..."
        value={text}
        onChange={handleChange}
      />
    </div>
  );
};

export default TextAnswer;
