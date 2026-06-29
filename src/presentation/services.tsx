/**
 * Shared service definitions (real brand logos via react-icons / Simple Icons),
 * used on the Connector slide and the Agent "sun" hub. Logos sit on a white chip
 * so their brand colours read on the deck's dark canvas.
 */
import type { IconType } from "react-icons";
import { SiGmail, SiSlack, SiAsana, SiCanva, SiGoogledrive, SiNotion } from "react-icons/si";

export type Service = { name: string; Icon: IconType; color: string };

export const SERVICES: Service[] = [
  { name: "Gmail", Icon: SiGmail, color: "#EA4335" },
  { name: "Canva", Icon: SiCanva, color: "#00C4CC" },
  { name: "Slack", Icon: SiSlack, color: "#4A154B" },
  { name: "Asana", Icon: SiAsana, color: "#F06A6A" },
  { name: "Drive", Icon: SiGoogledrive, color: "#1FA463" },
  { name: "Notion", Icon: SiNotion, color: "#111111" },
];

/** A service chip: white logo tile + name, on a dark bordered pill. */
export function ServiceChip({ s }: { s: Service }) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-tile px-3 py-2.5 shadow-lg">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white">
        <s.Icon style={{ color: s.color }} className="h-4 w-4" />
      </span>
      <span className="text-sm font-medium text-ink md:text-base">{s.name}</span>
    </div>
  );
}
