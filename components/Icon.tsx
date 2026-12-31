import { icons, type IconName } from "@/data/icons";

export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const { color, path, line, evenodd }: { color: string; path: string; line?: boolean; evenodd?: boolean } = icons[name];
  const paint = line
    ? { fill: "none", stroke: color, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const
    : { fill: color };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...paint}>
      <path d={path} fillRule={evenodd ? "evenodd" : undefined} />
    </svg>
  );
}
