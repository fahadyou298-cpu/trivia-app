import type { ReactNode } from "react";

interface QuizStatusProps {
  variant: "loading" | "error";
  message: ReactNode;
  title?: string;
  /** Buttons or other actions shown under the message. */
  children?: ReactNode;
}

/** Loading spinner or a friendly problem message shown in place of a question. */
export default function QuizStatus({ variant, message, title, children }: QuizStatusProps) {
  return (
    <section
      className="flex min-h-[22rem] animate-fade-up flex-col items-center justify-center gap-4 text-center"
      role={variant === "error" ? "alert" : "status"}
      data-testid={`quiz-${variant}`}
    >
      {variant === "loading" ? (
        <span aria-hidden className="size-12 animate-spin rounded-full border-4 border-white/10 border-t-violet-400" />
      ) : (
        <span aria-hidden className="text-4xl">🤔</span>
      )}
      {title && <h2 className="text-xl font-semibold">{title}</h2>}
      <div className={`max-w-md text-sm sm:text-base ${variant === "error" ? "text-slate-300" : "text-slate-300"}`}>
        {message}
      </div>
      {children && <div className="mt-2 flex w-full flex-col items-center gap-3">{children}</div>}
    </section>
  );
}
