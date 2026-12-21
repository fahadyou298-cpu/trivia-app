import type { Category } from "@/types/quiz";

interface CategorySelectorProps {
  categories: Category[];
  value: number | null;
  onChange: (id: number) => void;
  loading?: boolean;
}

export default function CategorySelector({ categories, value, onChange, loading = false }: CategorySelectorProps) {
  return (
    <div>
      <label htmlFor="category" className="mb-2 block text-sm font-semibold text-slate-300">
        Category
      </label>
      <div className="relative">
        <select
          id="category"
          value={value ?? ""}
          onChange={(e) => onChange(Number(e.target.value))}
          disabled={loading}
          className="w-full cursor-pointer appearance-none rounded-2xl border border-white/10 bg-slate-800/80 px-4 py-3.5 pr-10 text-base text-slate-100 transition-colors hover:border-violet-400/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 disabled:opacity-60"
        >
          <option value="" disabled>
            {loading ? "Loading categories…" : "Choose a category"}
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <span aria-hidden className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-slate-400">
          ▾
        </span>
      </div>
    </div>
  );
}
