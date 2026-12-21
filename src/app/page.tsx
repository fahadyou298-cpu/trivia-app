import Quiz from "@/components/Quiz";
import { QUIZ_CATEGORY, questions } from "@/data/questions";

export default function Home() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-8 sm:py-12">
      {/* Decorative floating blobs */}
      <div aria-hidden className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-violet-600/25 blur-3xl animate-float" />
      <div aria-hidden className="pointer-events-none absolute -right-20 bottom-10 size-80 rounded-full bg-cyan-500/20 blur-3xl animate-float [animation-delay:-4s]" />

      <div className="relative z-10 flex w-full justify-center">
        <Quiz title="Trivia Challenge" category={QUIZ_CATEGORY} questions={questions} />
      </div>
    </main>
  );
}
