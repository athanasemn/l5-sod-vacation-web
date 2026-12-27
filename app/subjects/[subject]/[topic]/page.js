import Link from "next/link";
import { modules } from "../../../data/modules";

export default async function LessonPage({ params }) {
  const { subject, topic } = await params;

  const module = modules[subject];
  const lesson = module?.topics.find(
    (item) => item.slug === topic
  );

  if (!lesson) {
    return <h1 className="p-10">Lesson not found.</h1>;
  }

  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">
      <Link
        href={`/subjects/${subject}`}
        className="text-blue-400"
      >
        ← Back to {module.title}
      </Link>

      <article className="mx-auto mt-10 max-w-3xl rounded-xl bg-slate-900 p-8">
        <p className="mb-3 text-blue-400">{module.title}</p>

        <h1 className="mb-6 text-3xl font-bold">
          {lesson.title}
        </h1>

        <p className="text-lg leading-8 text-slate-300">
          {lesson.content}
        </p>
      </article>
    </main>
  );
}