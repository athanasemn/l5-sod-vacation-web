
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const subjects = [
  {
    name: "React Development",
    slug: "react-development",
    description: "Learn React components, props, state and hooks."
  },
  {
    name: "Machine Learning",
    slug: "machine-learning",
    description: "Explore data cleaning, classification and machine learning."
  },
  {
    name: "Blockchain Technology",
    slug: "blockchain",
    description: "Understand blockchain, smart contracts and Solidity."
  }
];

export default function SubjectsPage() {
  const [followedSubjects, setFollowedSubjects] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("followedSubjects") || "[]"
    );

    setFollowedSubjects(saved);
  }, []);

  function toggleFollow(subjectName) {
    const updatedSubjects = followedSubjects.includes(subjectName)
      ? followedSubjects.filter((name) => name !== subjectName)
      : [...followedSubjects, subjectName];

    setFollowedSubjects(updatedSubjects);

    localStorage.setItem(
      "followedSubjects",
      JSON.stringify(updatedSubjects)
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-3">
          Explore Subjects
        </h1>

        <p className="text-slate-400 mb-8">
          Choose your learning subjects and follow them to track your progress.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {subjects.map((subject) => {
            const isFollowing = followedSubjects.includes(subject.name);

            return (
              <div
                key={subject.slug}
                className="bg-slate-900 border border-slate-800 p-6 rounded-xl"
              >
                <h2 className="text-xl font-bold mb-3">
                  {subject.name}
                </h2>

                <p className="text-slate-400 mb-6">
                  {subject.description}
                </p>

                <div className="flex flex-wrap gap-3">

                  <Link
                    href={`/subjects/${subject.slug}`}
                    className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
                  >
                    Start Learning
                  </Link>

                  <button
                    onClick={() => toggleFollow(subject.name)}
                    className={`px-4 py-2 rounded-lg ${
                      isFollowing
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    {isFollowing ? "Unfollow" : "Follow"}
                  </button>

                </div>
              </div>
            );
          })}

        </div>

      </div>
    </main>
  );
}
