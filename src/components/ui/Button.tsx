import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  fullWidthOnMobile?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none";

const variants = {
  primary:
    "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-900/40 hover:-translate-y-0.5 hover:shadow-violet-700/50",
  secondary: "border border-white/15 bg-white/5 text-slate-100 hover:-translate-y-0.5 hover:bg-white/10",
};

/** Shared button used across the start, quiz and results screens. */
export default function Button({
  variant = "primary",
  fullWidthOnMobile = false,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${fullWidthOnMobile ? "max-sm:w-full" : ""} ${className}`}
      {...props}
    />
  );
}
