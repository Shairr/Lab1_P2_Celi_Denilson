const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
  const inputId = `question-${questionId}-${option.value}`;

  const handleChange = () => {
    onAnswer(questionId, option.value);
  };

  return (
    <label className="choice-option" htmlFor={inputId}>
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        checked={checked}
        onChange={handleChange}
      />
      {option.label}
    </label>
  );
};

export default ChoiceOption;
