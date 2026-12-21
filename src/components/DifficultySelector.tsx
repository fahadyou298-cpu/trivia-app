import { DIFFICULTIES, type Difficulty } from "@/types/quiz";
import OptionGroup from "./ui/OptionGroup";

interface DifficultySelectorProps {
  value: Difficulty | null;
  onChange: (difficulty: Difficulty) => void;
}

const ICONS: Record<Difficulty, string> = { easy: "🟢", medium: "🟡", hard: "🔴" };

export default function DifficultySelector({ value, onChange }: DifficultySelectorProps) {
  return (
    <OptionGroup
      label="Difficulty"
      name="difficulty"
      value={value}
      onChange={onChange}
      options={DIFFICULTIES.map((d) => ({
        value: d,
        label: (
          <span className="whitespace-nowrap capitalize">
            <span aria-hidden className="mr-1.5 text-xs">{ICONS[d]}</span>
            {d}
          </span>
        ),
      }))}
    />
  );
}
