import type { ReactNode } from "react";

export interface Option<T extends string | number> {
  value: T;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

interface OptionGroupProps<T extends string | number> {
  label: string;
  name: string;
  options: Option<T>[];
  value: T | null;
  onChange: (value: T) => void;
  columns?: 2 | 3;
}

/** Accessible segmented radio group, shared by the difficulty, count and source selectors. */
export default function OptionGroup<T extends string | number>({
  label,
  name,
  options,
  value,
  onChange,
  columns = 3,
}: OptionGroupProps<T>) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-slate-300">{label}</legend>
      <div className={`grid gap-2 ${columns === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-3"}`}>
        {options.map((option) => {
          const checked = option.value === value;
          return (
            <label
              key={String(option.value)}
              className={`relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border px-3 py-3 text-center transition-all has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-violet-400 ${
                checked
                  ? "border-violet-400 bg-violet-500/20 text-white shadow-lg shadow-violet-900/30"
                  : "border-white/10 bg-white/5 text-slate-300 hover:border-violet-400/50 hover:bg-white/10"
              } ${option.disabled ? "pointer-events-none opacity-40" : ""}`}
            >
              <input
                type="radio"
                name={name}
                value={String(option.value)}
                checked={checked}
                disabled={option.disabled}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              <span className="font-semibold">{option.label}</span>
              {option.description && <span className="mt-0.5 text-xs text-slate-400">{option.description}</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
