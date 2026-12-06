import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Panel from "./components/Panel.jsx";
import RegisterForm from "./components/RegisterForm.jsx";
import QuestionCard from "./components/QuestionCard.jsx";
import ChoiceOption from "./components/ChoiceOption.jsx";
import TextAnswer from "./components/TextAnswer.jsx";
import AdminQuestionForm from "./components/AdminQuestionForm.jsx";
import questions from "./data/questions.js";

const App = () => {
  const [answers, setAnswers] = useState({});

  const answeredCount = Object.values(answers).filter(
    (value) => value.trim() !== "",
  ).length;

  const handleAnswer = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleClear = () => {
    setAnswers({});
  };

  return (
    <>
      <Header answered={answeredCount} total={questions.length} />
      <main className="app-main">
        <Panel id="register" title="Registro">
          <RegisterForm />
        </Panel>

        <Panel id="survey" title="Preguntas">
          <QuestionCard
            question={questions[0]}
            number={1}
            total={questions.length}
          >
            <ChoiceOption
              questionId={questions[0].id}
              option={questions[0].options[0]}
              checked={answers[questions[0].id] === questions[0].options[0].value}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={questions[0].id}
              option={questions[0].options[1]}
              checked={answers[questions[0].id] === questions[0].options[1].value}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={questions[0].id}
              option={questions[0].options[2]}
              checked={answers[questions[0].id] === questions[0].options[2].value}
              onAnswer={handleAnswer}
            />
          </QuestionCard>

          <QuestionCard
            question={questions[1]}
            number={2}
            total={questions.length}
          >
            <ChoiceOption
              questionId={questions[1].id}
              option={questions[1].options[0]}
              checked={answers[questions[1].id] === questions[1].options[0].value}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={questions[1].id}
              option={questions[1].options[1]}
              checked={answers[questions[1].id] === questions[1].options[1].value}
              onAnswer={handleAnswer}
            />
            <ChoiceOption
              questionId={questions[1].id}
              option={questions[1].options[2]}
              checked={answers[questions[1].id] === questions[1].options[2].value}
              onAnswer={handleAnswer}
            />
          </QuestionCard>

          <QuestionCard
            question={questions[2]}
            number={3}
            total={questions.length}
          >
            <TextAnswer
              questionId={questions[2].id}
              value={answers[questions[2].id] ?? ""}
              onAnswer={handleAnswer}
            />
          </QuestionCard>

          <button
            type="button"
            onClick={handleClear}
            disabled={answeredCount === 0}
          >
            Borrar mis respuestas
          </button>
        </Panel>

        <Panel id="admin" title="Administración">
          <AdminQuestionForm />
        </Panel>
      </main>
      <Footer />
    </>
  );
};

export default App;
