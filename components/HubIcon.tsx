import type { IconName } from "@/lib/stateHubs";

type HubIconName = IconName | "phone" | "arrow" | "pin";

const PATHS: Record<HubIconName, string> = {
  shield:
    "M12 3 5 6v6c0 4.2 2.9 7.4 7 8.5 4.1-1.1 7-4.3 7-8.5V6l-7-3z M9 12l2 2 4-4",
  key: "M14.5 9.5a4.5 4.5 0 1 0-4.2 6.2L14 20h2v-2h2v-2h2l-1.3-1.3A4.5 4.5 0 0 0 14.5 9.5z M8.2 9.5h.01",
  map: "M9 18 3 20V6l6-2 6 2 6-2v14l-6 2-6-2z M9 4v14 M15 6v14",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4",
  home: "M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5z",
  handshake:
    "M8 13 5.5 10.5a2 2 0 0 1 0-3L8 5 M16 13l2.5-2.5a2 2 0 0 0 0-3L16 5 M8 13l2.2 2.2a2 2 0 0 0 2.8 0L16 13 M3 14l2 2 M21 14l-2 2",
  doc: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z M14 3v5h5 M8 13h8 M8 17h6",
  stamp: "M5 21h14 M8 17h8l1-5H7l1 5z M9 12V8a3 3 0 0 1 6 0v4",
  calendar: "M4 6h16v14H4z M4 10h16 M8 4v4 M16 4v4",
  coins: "M8 6h8a4 4 0 0 1 0 8H8A4 4 0 0 1 8 6z M8 10h8a4 4 0 0 1 0 8H8a4 4 0 0 1 0-8z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20 20l-3.5-3.5",
  chat: "M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  phone:
    "M7 3h3l1.5 4-2 1.5a12 12 0 0 0 6 6L17 13l4 1.5V18a2 2 0 0 1-2 2A15 15 0 0 1 4 7a2 2 0 0 1 2-2z",
  arrow: "M5 12h14 M13 6l6 6-6 6",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z M12 10.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
};

export function HubIcon({ name }: { name: HubIconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}
