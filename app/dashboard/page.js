
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [results, setResults] = useState([]);
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("loggedInUser");
    const savedResults = localStorage.getItem("quizResults");
    const savedSubjects = localStorage.getItem("followedSubjects");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    if (savedResults) {
      setResults(JSON.parse(savedResults));
    }

    if (savedSubjects) {
      setSubjects(JSON.parse(savedSubjects));
    }
  }, []);

  const totalQuizzes = results.length;

  const averageScore =
    totalQuizzes > 0
      ? Math.round(
          results.reduce(
            (total, result) =>
              total + (result.score / result.total) * 100,
            0
          ) / totalQuizzes
        )
      : 0;

  const latestResult = results[results.length - 1];

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-3">
          Student Dashboard
        </h1>

        <p className="text-slate-400 mb-8">
          Welcome back, {user?.name || "Student"}!
          Track your learning progress here.
        </p>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <p className="text-slate-400 mb-2">Quizzes Completed</p>
            <h2 className="text-3xl font-bold text-blue-400">
              {totalQuizzes}
            </h2>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <p className="text-slate-400 mb-2">Average Score</p>
            <h2 className="text-3xl font-bold text-green-400">
              {averageScore}%
            </h2>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <p className="text-slate-400 mb-2">Followed Subjects</p>
            <h2 className="text-3xl font-bold text-purple-400">
              {subjects.length}
            </h2>
          </div>

        </div>

        {/* Followed subjects */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold mb-5">
            My Subjects
          </h2>

          {subjects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

              {subjects.map((subject) => (
                <div
                  key={subject}
                  className="bg-slate-900 p-5 rounded-xl border border-slate-800"
                >
                  <h3 className="font-semibold mb-3">
                    {subject}
                  </h3>

                  <Link
                    href="/subjects"
                    className="text-blue-400 hover:underline"
                  >
                    Continue learning
                  </Link>
                </div>
              ))}

            </div>
          ) : (
            <div className="bg-slate-900 p-6 rounded-xl">
              <p className="text-slate-400 mb-3">
                You haven't followed any subjects yet.
              </p>

              <Link
                href="/subjects"
                className="text-blue-400 hover:underline"
              >
                Explore subjects
              </Link>
            </div>
          )}

        </section>

        {/* Latest result */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold mb-5">
            Latest Quiz Result
          </h2>

          {latestResult ? (
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
              <h3 className="text-lg font-semibold mb-2">
                {latestResult.subject}
              </h3>

              <p className="text-blue-400 text-2xl font-bold mb-2">
                {latestResult.score}/{latestResult.total}
              </p>

              <p className="text-slate-400">
                Completed: {latestResult.date}
              </p>
            </div>
          ) : (
            <div className="bg-slate-900 p-6 rounded-xl">
              <p className="text-slate-400">
                You haven't completed a quiz yet.
              </p>

              <Link
                href="/quiz"
                className="inline-block mt-4 text-blue-400 hover:underline"
              >
                Take your first quiz
              </Link>
            </div>
          )}

        </section>

        {/* Quiz history */}
        <section>

          <h2 className="text-2xl font-bold mb-5">
            Quiz History
          </h2>

          {results.length > 0 ? (
            <div className="overflow-x-auto bg-slate-900 rounded-xl border border-slate-800">

              <table className="w-full text-left">
                <thead className="bg-slate-800">
                  <tr>
                    <th className="p-4">Subject</th>
                    <th className="p-4">Score</th>
                    <th className="p-4">Percentage</th>
                    <th className="p-4">Date</th>
                  </tr>
                </thead>

                <tbody>
                  {[...results].reverse().map((result, index) => (
                    <tr key={index} className="border-t border-slate-800">
                      <td className="p-4">{result.subject}</td>

                      <td className="p-4">
                        {result.score}/{result.total}
                      </td>

                      <td className="p-4 text-green-400">
                        {Math.round(
                          (result.score / result.total) * 100
                        )}%
                      </td>

                      <td className="p-4 text-slate-400">
                        {result.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

            </div>
          ) : (
            <p className="text-slate-400 bg-slate-900 p-6 rounded-xl">
              Your quiz history will appear here after you submit a quiz.
            </p>
          )}

        </section>

      </div>
    </main>
  );
}
