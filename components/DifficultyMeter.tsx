type Tier = "easy" | "medium" | "hard";

const LEVELS: Record<string, number> = {
  "fácil": 1,
  "fácil-média": 2,
  "média": 3,
  "média-avançada": 4,
  "avançada": 5,
};

const TIERS: Record<string, Tier> = {
  "fácil": "easy",
  "fácil-média": "easy",
  "média": "medium",
  "média-avançada": "hard",
  "avançada": "hard",
};

const TIER_STYLES: Record<Tier, { bar: string; text: string }> = {
  easy: { bar: "bg-level-easy", text: "text-level-easy" },
  medium: { bar: "bg-level-medium", text: "text-level-medium" },
  hard: { bar: "bg-level-hard", text: "text-level-hard" },
};

export default function DifficultyMeter({ difficulty }: { difficulty: string }) {
  const level = LEVELS[difficulty] ?? 3;
  const tier = TIERS[difficulty] ?? "medium";
  const style = TIER_STYLES[tier];

  return (
    <div className="flex items-center gap-2 shrink-0">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`w-1.5 h-3 rounded-full ${i < level ? style.bar : "bg-bg-5"}`}
          />
        ))}
      </div>
      <span className={`text-2xs ${style.text} whitespace-nowrap`}>{difficulty}</span>
    </div>
  );
}
