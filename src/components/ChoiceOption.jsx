const ChoiceOption = ({ questionId, option }) => {
  const inputId = `question-${questionId}-${option.value}`;

  const handleChange = () => {
    console.log(`Pregunta ${questionId}: ${option.value}`);
  };

  return (
    <label className="choice-option" htmlFor={inputId}>
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        onChange={handleChange}
      />
      {option.label}
    </label>
  );
};

export default ChoiceOption;
