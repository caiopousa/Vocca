"use client";

const MAX_FOCUS = 3;

export default function FocusSelector({
  value,
  options,
  onChange,
}: {
  value: string[];
  options: string[];
  onChange: (value: string[]) => void;
}) {
  function toggle(option: string) {
    const isSelected = value.includes(option);
    if (isSelected) {
      if (value.length === 1) return; // mínimo de 1
      onChange(value.filter((v) => v !== option));
    } else {
      if (value.length >= MAX_FOCUS) return; // máximo de 3
      onChange([...value, option]);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isSelected = value.includes(opt);
          const isLastSelected = isSelected && value.length === 1;
          const isMaxedOut = !isSelected && value.length >= MAX_FOCUS;
          const disabled = isLastSelected || isMaxedOut;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => toggle(opt)}
              disabled={disabled}
              className={`chip h-8 px-3 rounded text-xs font-medium transition-colors ${
                isSelected
                  ? "bg-accent text-[#1a0a1a]"
                  : "bg-bg-4 text-text-dim border border-border hover:bg-bg-5 hover:text-text"
              } ${disabled ? "opacity-50 cursor-not-allowed hover:bg-bg-4 hover:text-text-dim" : ""}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      <p className="text-2xs text-text-muted">
        Escolha de 1 a {MAX_FOCUS} focos ({value.length}/{MAX_FOCUS})
      </p>
    </div>
  );
}
