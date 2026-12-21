export type AnswerState = "idle" | "correct" | "wrong" | "dimmed";

interface AnswerButtonProps {
  label: string;
  /** Letter shown in the badge, e.g. "A". */
  letter: string;
  state: AnswerState;
  disabled: boolean;
  onSelect: () => void;
}

const stateStyles: Record<AnswerState, string> = {
  idle:
    "border-white/10 bg-white/5 hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-violet-500/10 active:translate-y-0",
  correct: "border-emerald-400 bg-emerald-500/20 text-emerald-50 animate-pop",
  wrong: "border-rose-400 bg-rose-500/20 text-rose-50 animate-shake",
  dimmed: "border-white/5 bg-white/[0.02] opacity-50",
};

const badgeStyles: Record<AnswerState, string> = {
  idle: "bg-white/10 text-slate-200 group-hover:bg-violet-500 group-hover:text-white",
  correct: "bg-emerald-500 text-white",
  wrong: "bg-rose-500 text-white",
  dimmed: "bg-white/5 text-slate-500",
};

export default function AnswerButton({ label, letter, state, disabled, onSelect }: AnswerButtonProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      data-state={state}
      className={`group flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-base font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 disabled:cursor-default sm:py-4 ${stateStyles[state]}`}
    >
      <span
        className={`flex size-8 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${badgeStyles[state]}`}
        aria-hidden
      >
        {state === "correct" ? "✓" : state === "wrong" ? "✕" : letter}
      </span>
      <span className="flex-1">{label}</span>
    </button>
  );
}
