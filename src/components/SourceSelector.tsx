import type { QuestionSource } from "@/types/quiz";
import OptionGroup from "./ui/OptionGroup";

interface SourceSelectorProps {
  value: QuestionSource;
  onChange: (source: QuestionSource) => void;
}

export const SOURCE_LABELS: Record<QuestionSource, string> = {
  live: "Live Questions",
  local: "My Questions",
};

export default function SourceSelector({ value, onChange }: SourceSelectorProps) {
  return (
    <OptionGroup
      label="Question source"
      name="source"
      columns={2}
      value={value}
      onChange={onChange}
      options={[
        {
          value: "live",
          label: <span><span aria-hidden className="mr-1.5">🌐</span>{SOURCE_LABELS.live}</span>,
          description: "Fresh from Open Trivia DB · 24 categories",
        },
        {
          value: "local",
          label: <span><span aria-hidden className="mr-1.5">📚</span>{SOURCE_LABELS.local}</span>,
          description: "Built-in question bank · works offline",
        },
      ]}
    />
  );
}
