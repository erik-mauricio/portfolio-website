type ChipProps = {
  skill: string;
  /** "skill" tints the chip in the same blue as bold skills in Experience. */
  variant?: "neutral" | "skill";
};

export default function Chip({ skill, variant = "neutral" }: ChipProps) {
  const tone =
    variant === "skill"
      ? "border-0 bg-skill/12 text-skill"
      : "badge-ghost text-base-content/70";

  return <span className={`badge badge-sm font-mono text-xs ${tone}`}>{skill}</span>;
}
