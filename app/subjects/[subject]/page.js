import Link from "next/link";
import { modules } from "../../data/modules";

export default async function SubjectPage({ params }) {
  const { subject } = await params;
  const module = modules[subject];

  if (!module) {
    return <h1 className="p-10">Module not found.</h1>;
  }

  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">
      <Link href="/subjects" className="text-blue-400">
        ← Back to Modules
      </Link>

      <h1 className="mb-8 mt-6 text-4xl font-bold">
        {module.title}
      </h1>

      <div className="grid gap-5 md:grid-cols-3">
        {module.topics.map((topic) => (
          <Link
            key={topic.slug}
            href={`/subjects/${subject}/${topic.slug}`}
            className="rounded-xl bg-slate-900 p-6 transition hover:bg-slate-800"
          >
            <h2 className="text-xl font-semibold">
              {topic.title}
            </h2>

            <p className="mt-4 text-blue-400">
              Read lesson →
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}