import { STICKERS } from "@/lib/sprites";

const COLORS: Record<string, string> = {
  B: "#d42a38", C: "#8f1424", D: "#141011", E: "#2b1d20", G: "#ec8577", S: "#8fb9d6", W: "#fdf8ee", Y: "#ffc857", e: "#141011",
};

/* Pixel stickers with a paper edge, drawn like the sunset at the bottom of the page. */
export function Gear({ id }: { id: keyof typeof STICKERS }) {
  const cells = STICKERS[id].flatMap((row, y) => [...row].map((c, x) => ({ c, x, y }))).filter(({ c }) => c !== ".");
  return (
    <svg viewBox="-1 -1 18 18" aria-hidden="true" shapeRendering="crispEdges" className="block w-full drop-shadow-[0_6px_6px_rgb(20_14_15/0.35)]">
      <path fill="#fdf8ee" d={cells.map(({ x, y }) => `M${x - 1} ${y - 1}h3v3h-3z`).join("")} />
      {Object.entries(COLORS).map(([key, fill]) => {
        const d = cells.filter(({ c }) => c === key).map(({ x, y }) => `M${x} ${y}h1v1h-1z`).join("");
        return d && <path key={key} fill={fill} d={d} />;
      })}
    </svg>
  );
}
