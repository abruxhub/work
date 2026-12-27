import { STICKERS } from "@/lib/sprites";

const COLORS: Record<string, string> = {
  B: "#b8895a", C: "#8a5a3c", D: "#3a2418", E: "#4a2c1d", G: "#c9a882", S: "#8fb9d6", W: "#faf4e8", Y: "#e0a83e", e: "#3a2418",
};

/* Pixel stickers with a paper edge, drawn like the sunset at the bottom of the page. */
export function Gear({ id }: { id: keyof typeof STICKERS }) {
  const cells = STICKERS[id].flatMap((row, y) => [...row].map((c, x) => ({ c, x, y }))).filter(({ c }) => c !== ".");
  return (
    <svg viewBox="-1 -1 18 18" aria-hidden="true" shapeRendering="crispEdges" className="block w-full drop-shadow-[0_6px_6px_rgb(58_36_24/0.35)]">
      <path fill="#faf4e8" d={cells.map(({ x, y }) => `M${x - 1} ${y - 1}h3v3h-3z`).join("")} />
      {Object.entries(COLORS).map(([key, fill]) => {
        const d = cells.filter(({ c }) => c === key).map(({ x, y }) => `M${x} ${y}h1v1h-1z`).join("");
        return d && <path key={key} fill={fill} d={d} />;
      })}
    </svg>
  );
}
