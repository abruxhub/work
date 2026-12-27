import type { BagItem } from "@/content/site";

export const palette = { espresso: "#3a2418", brown: "#4a2c1d", cocoa: "#6b4430", wine: "#8a5a3c", gold: "#b8895a", tan: "#e4d3b4", cream: "#f4ead6", sky: "#8fb9d6", sun: "#e0a83e" };
const C = palette;

const art: Record<BagItem["id"], React.ReactNode> = {
  headset: (
    <>
      <path d="M20 60V48a30 30 0 0 1 60 0v12" fill="none" stroke={C.espresso} strokeWidth="8" strokeLinecap="round" />
      <path d="M26 47a24 24 0 0 1 48 0" fill="none" stroke={C.gold} strokeWidth="3" strokeLinecap="round" />
      <rect x="10" y="52" width="21" height="32" rx="10" fill={C.wine} /><rect x="69" y="52" width="21" height="32" rx="10" fill={C.wine} />
      <rect x="25" y="55" width="9" height="26" rx="4.5" fill={C.espresso} /><rect x="66" y="55" width="9" height="26" rx="4.5" fill={C.espresso} />
      <path d="M20 82c2 9 10 11 22 11" fill="none" stroke={C.espresso} strokeWidth="4" strokeLinecap="round" /><circle cx="46" cy="93" r="5" fill={C.gold} />
    </>
  ),
  mouse: (
    <>
      <path d="M50 24C50 12 62 14 62 5" fill="none" stroke={C.espresso} strokeWidth="4" strokeLinecap="round" />
      <rect x="26" y="22" width="48" height="72" rx="24" fill={C.espresso} />
      <path d="M50 22v28M26 50h48" stroke={C.gold} strokeWidth="2.5" /><rect x="46" y="31" width="8" height="14" rx="4" fill={C.cream} />
      <path d="m43 67 14 14m0-14-14 14" stroke={C.gold} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  jersey: (
    <>
      <path d="m34 12-26 14 9 24 12-5v46h42V45l12 5 9-24-26-14c-4 9-28 9-32 0Z" fill={C.cocoa} stroke={C.espresso} strokeWidth="3" strokeLinejoin="round" />
      <path d="M34 12c4 14 28 14 32 0" fill="none" stroke={C.sun} strokeWidth="5" /><path d="M29 82h42" stroke={C.sun} strokeWidth="4" />
      <text x="50" y="58" textAnchor="middle" fontSize="15" fontWeight="800" fill={C.cream}>abruX</text>
    </>
  ),
  flag: (
    <>
      <path d="M16 8v86" stroke={C.gold} strokeWidth="5" strokeLinecap="round" />
      <path d="M18 14c22-9 44 9 72 0v50c-28 9-50-9-72 0Z" fill={C.cream} />
      <path d="M18 14c22-9 44 9 72 0v17c-28 9-50-9-72 0ZM18 47c22-9 44 9 72 0v17c-28 9-50-9-72 0Z" fill={C.sky} />
      <circle cx="54" cy="39" r="6" fill={C.sun} />
    </>
  ),
  pass: (
    <>
      <path d="M30 2 48 26M70 2 52 26" stroke={C.wine} strokeWidth="6" strokeLinecap="round" />
      <rect x="22" y="24" width="56" height="70" rx="9" fill={C.cream} stroke={C.espresso} strokeWidth="3" />
      <rect x="42" y="30" width="16" height="4" rx="2" fill={C.espresso} /><rect x="32" y="42" width="36" height="24" rx="4" fill={C.gold} />
      <path d="m44 48 12 12m0-12-12 12" stroke={C.cream} strokeWidth="4" strokeLinecap="round" />
      <path d="M33 74h34M33 82h22" stroke={C.espresso} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
};

/* Drawings of abril's things, for the gaming bag and the About collage. */
export function Gear({ id }: { id: BagItem["id"] }) {
  return <svg viewBox="0 0 100 100" aria-hidden="true" className="block w-full drop-shadow-[0_8px_8px_rgb(58_36_24/0.3)]">{art[id]}</svg>;
}
