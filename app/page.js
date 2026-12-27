
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
     

      {/* Hero section */}
      <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-400">
          Learn • Practise • Succeed
        </p>

        <h2 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
          Your Journey to
          <span className="text-blue-400"> Academic Excellence</span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Access learning materials, practise national examination
          questions, take quizzes and track your learning progress.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/subjects"
            className="rounded-lg bg-blue-600 px-7 py-3 font-semibold transition hover:bg-blue-700"
          >
            Start Learning
          </Link>

          <Link
            href="/login"
            className="rounded-lg border border-slate-500 px-7 py-3 font-semibold transition hover:bg-slate-800"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid gap-6 px-8 pb-20 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-xl font-bold text-blue-400">
            Learning Materials
          </h3>
          <p className="mt-3 text-slate-300">
            Explore organized learning materials for different subjects.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-xl font-bold text-blue-400">
            Practice Quizzes
          </h3>
          <p className="mt-3 text-slate-300">
            Test your knowledge with interactive questions.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-xl font-bold text-blue-400">
            Track Progress
          </h3>
          <p className="mt-3 text-slate-300">
            Follow your learning progress and quiz results.
          </p>
        </div>
      </section>
    </main>
  );
}
