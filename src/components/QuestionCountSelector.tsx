import { QUESTION_COUNTS, type QuestionCount } from "@/types/quiz";
import OptionGroup from "./ui/OptionGroup";

interface QuestionCountSelectorProps {
  value: QuestionCount | null;
  onChange: (count: QuestionCount) => void;
}

export default function QuestionCountSelector({ value, onChange }: QuestionCountSelectorProps) {
  return (
    <OptionGroup
      label="Number of questions"
      name="amount"
      value={value}
      onChange={onChange}
      options={QUESTION_COUNTS.map((n) => ({ value: n, label: n, description: "questions" }))}
    />
  );
}
