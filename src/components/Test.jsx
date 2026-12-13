import React, { useState } from "react";
import Result from "./Result";

function Test({ questions: { title, questions } }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [statusDisabled, setStatusDisabled] = useState(false);

  const [answers, setAnswers] = useState([]); // Javoblar array

  const handleNextQuestion = () => {
    if (!selectedAnswer) {
      alert("Javob tanlang!");
      return;
    }

    const correctAnswer = questions[questionIndex].answer;

    const answerData = {
      question: questions[questionIndex].question,
      selectedAnswer,
      correctAnswer,
      isCorrect: selectedAnswer === correctAnswer,
    };

    const newAnswers = [...answers];
    newAnswers[questionIndex] = answerData;
    setAnswers(newAnswers);

    setSelectedAnswer(null);
    setStatusDisabled(false);

    setQuestionIndex(questionIndex + 1);
  };

  // TEST TUGAGANDA
  if (questionIndex === questions.length) {
    const correctAnswerCount = answers.filter(a => a.isCorrect).length;

    return (
      <Result
        title={title}
        answers={answers}
        correctAnswerCount={correctAnswerCount}
        questionsLenght={questions.length}
      />
    );
  }

  const currentQuestion = questions[questionIndex];

  return (
    <div className="test__main">
      <h2>
        Savol {questionIndex + 1} / {questions.length}
      </h2>
      <h3>{currentQuestion.question}</h3>

      <ul>
        {currentQuestion.options.map((option, index) => {
          const letter = String.fromCharCode(65 + index);
          return (
            <li key={option}>
              <label>
                <span>{letter}. </span>
                <input
                  type="radio"
                  name="option"
                  checked={selectedAnswer === option}
                  onChange={() => setSelectedAnswer(option)}
                />
                {option}
              </label>
            </li>
          );
        })}
      </ul>

      <button onClick={handleNextQuestion}>
        {questionIndex + 1 === questions.length ? "Yakunlash" : "Keyingi savol"}
      </button>
    </div>
  );
}

export default Test;
