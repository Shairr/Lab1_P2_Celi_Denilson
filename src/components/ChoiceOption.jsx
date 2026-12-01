const ChoiceOption = ({ questionId, option }) => {
  const inputId = `question-${questionId}-${option.value}`;

  return (
    <label className="choice-option" htmlFor={inputId}>
      <input
        id={inputId}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
      />
      {option.label}
    </label>
  );
};

export default ChoiceOption;
