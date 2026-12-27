
"use client";

import { useState } from "react";
import { questions } from "../data/questions";

export default function PracticePage() {
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});

  const allQuestions = Object.entries(questions).flatMap(
    ([subject, subjectQuestions]) =>
      subjectQuestions.map((question, index) => ({
        ...question,
        subject,
        id: `${subject}-${index}`
      }))
  );

  const filteredQuestions = allQuestions.filter((question) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      question.question.toLowerCase().includes(searchText) ||
      question.subject.toLowerCase().includes(searchText) ||
      question.options.some((option) =>
        option.toLowerCase().includes(searchText)
      );

    const matchesSubject =
      selectedSubject === "All" ||
      question.subject === selectedSubject;

    return matchesSearch && matchesSubject;
  });

  function handleAnswer(id, option) {
    setAnswers((previous) => ({
      ...previous,
      [id]: option
    }));
  }

  function checkAnswer(id) {
    setChecked((previous) => ({
      ...previous,
      [id]: true
    }));
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold mb-3">
          National Examination Practice
        </h1>

        <p className="text-slate-400 mb-8">
          Search questions, select answers and test your knowledge.
        </p>

        {/* Search and subject filter */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions..."
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
          />

          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
          >
            <option value="All">All Subjects</option>

            {Object.keys(questions).map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>

        </div>

        <p className="text-slate-400 mb-6">
          Showing {filteredQuestions.length} question(s)
        </p>

        {/* Questions */}
        <div className="space-y-6">

          {filteredQuestions.map((question, index) => (
            <div
              key={question.id}
              className="bg-slate-900 p-6 rounded-xl border border-slate-800"
            >

              <p className="text-blue-400 text-sm mb-2">
                {question.subject}
              </p>

              <h2 className="text-lg font-semibold mb-5">
                {index + 1}. {question.question}
              </h2>

              <div className="space-y-3">

                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
                      answers[question.id] === option
                        ? "border-blue-500 bg-blue-950"
                        : "border-slate-700 bg-slate-800 hover:bg-slate-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={option}
                      checked={answers[question.id] === option}
                      disabled={Boolean(checked[question.id])}
                      onChange={() =>
                        handleAnswer(question.id, option)
                      }
                    />

                    <span>{option}</span>
                  </label>
                ))}

              </div>

              <button
                onClick={() => checkAnswer(question.id)}
                disabled={
                  !answers[question.id] ||
                  Boolean(checked[question.id])
                }
                className="mt-5 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:cursor-not-allowed"
              >
                Check Answer
              </button>

              {checked[question.id] && (
                <p
                  className={`mt-4 font-medium ${
                    answers[question.id] === question.answer
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {answers[question.id] === question.answer
                    ? "Correct answer!"
                    : `Incorrect. Correct answer: ${question.answer}`}
                </p>
              )}

            </div>
          ))}

          {filteredQuestions.length === 0 && (
            <div className="bg-slate-900 p-8 rounded-xl text-center">
              <h2 className="text-xl font-semibold mb-2">
                No questions found
              </h2>

              <p className="text-slate-400">
                Try another search or select a different subject.
              </p>
            </div>
          )}

        </div>

      </div>
    </main>
  );
}
