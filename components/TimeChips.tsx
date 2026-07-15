"use client";

const OPTIONS: Array<"15" | "30" | "45" | "60"> = ["15", "30", "45", "60"];

export default function TimeChips({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: "15" | "30" | "45" | "60") => void;
}) {
  return (
    <div className="flex gap-2">
      {OPTIONS.map((opt) => {
        const isActive = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`chip flex-1 h-10 rounded text-xs font-semibold transition-colors ${
              isActive
                ? "bg-accent text-[#1a0a1a]"
                : "bg-bg-4 text-text-dim border border-border hover:bg-bg-5 hover:text-text"
            }`}
          >
            {opt} min
          </button>
        );
      })}
    </div>
  );
}
