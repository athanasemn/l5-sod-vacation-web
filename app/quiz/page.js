
"use client";

import { useState } from "react";
import { questions } from "../data/questions";

export default function QuizPage() {
  const [subject, setSubject] = useState("React Development");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const quizQuestions = questions[subject];

  const score = quizQuestions.filter(
    (question, index) =>
      answers[index] === question.answer
  ).length;

  function handleAnswer(index, option) {
    setAnswers((previous) => ({
      ...previous,
      [index]: option
    }));
  }

  function handleSubmit() {
    if (Object.keys(answers).length !== quizQuestions.length) {
      return;
    }

    const result = {
      subject,
      score,
      total: quizQuestions.length,
      date: new Date().toLocaleString()
    };

    const previousResults = JSON.parse(
      localStorage.getItem("quizResults") || "[]"
    );

    localStorage.setItem(
      "quizResults",
      JSON.stringify([...previousResults, result])
    );

    setSubmitted(true);
  }

  function handleTryAgain() {
    setAnswers({});
    setSubmitted(false);
  }

  function handleSubjectChange(e) {
    setSubject(e.target.value);
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-3">
          Interactive Quiz
        </h1>

        <p className="text-slate-400 mb-8">
          Answer the questions and test your knowledge.
        </p>

        {/* Subject selection */}
        <label className="block mb-2 font-medium">
          Choose a subject:
        </label>

        <select
          value={subject}
          onChange={handleSubjectChange}
          disabled={submitted}
          className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 mb-8"
        >
          {Object.keys(questions).map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <div className="flex justify-between items-center mb-5">
          <p className="text-slate-400">
            Questions: {quizQuestions.length}
          </p>

          <p className="text-blue-400">
            Answered: {Object.keys(answers).length}/{quizQuestions.length}
          </p>
        </div>

        {/* Quiz questions */}
        <div className="space-y-6">

          {quizQuestions.map((question, index) => (
            <div
              key={index}
              className="bg-slate-900 p-6 rounded-xl border border-slate-800"
            >

              <h2 className="font-semibold text-lg mb-5">
                {index + 1}. {question.question}
              </h2>

              <div className="space-y-3">

                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
                      answers[index] === option
                        ? "bg-blue-950 border-blue-500"
                        : "bg-slate-800 border-slate-700"
                    }`}
                  >

                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={answers[index] === option}
                      disabled={submitted}
                      onChange={() =>
                        handleAnswer(index, option)
                      }
                    />

                    <span>{option}</span>

                  </label>
                ))}

              </div>

              {submitted && (
                <div className="mt-4 space-y-2">
                  <p
                    className={
                      answers[index] === question.answer
                        ? "text-green-400"
                        : "text-red-400"
                    }
                  >
                    {answers[index] === question.answer
                      ? "Correct!"
                      : "Incorrect."}
                  </p>

                  <p className="text-slate-300 text-sm">
                    Correct answer: {question.answer}
                  </p>
                </div>
              )}

            </div>
          ))}

        </div>

        {/* Submit or result */}
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={
              Object.keys(answers).length !== quizQuestions.length
            }
            className="w-full mt-8 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:cursor-not-allowed p-4 rounded-lg font-semibold"
          >
            Submit Quiz
          </button>
        ) : (
          <div className="mt-8 bg-slate-900 p-8 rounded-xl text-center">

            <h2 className="text-2xl font-bold mb-4">
              Quiz Completed!
            </h2>

            <p className="text-4xl font-bold text-blue-400 mb-3">
              {score}/{quizQuestions.length}
            </p>

            <p className="text-slate-300 mb-6">
              Your score: {Math.round(
                (score / quizQuestions.length) * 100
              )}%
            </p>

            <button
              onClick={handleTryAgain}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
            >
              Try Again
            </button>

          </div>
        )}

      </div>
    </main>
  );
}
