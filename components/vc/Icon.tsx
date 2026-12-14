const PATHS = {
  play: "M8 5.5v13l10-6.5z",
  scroll: "M6 3h12v18H6zM9 8h6M9 12h6M9 16h4",
  deck: "M3 5h18v12H3zM8 21h8M12 17v4",
  check: "M5 12.5l4.5 4.5L19 7.5",
  cross: "M6 6l12 12M18 6L6 18",
  clock: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 7v5l3 2",
  revoked: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM5.6 5.6l12.8 12.8",
  master: "M4 4h11l5 5v11H4zM15 4v5h5M8 14l2.5 2.5L16 11",
  seal: "M12 2l2.4 2.1 3.1-.4.9 3 2.8 1.5-1 3 1 3-2.8 1.5-.9 3-3.1-.4L12 22l-2.4-2.1-3.1.4-.9-3L2.8 15.8l1-3-1-3 2.8-1.5.9-3 3.1.4z",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  reset: "M4 4v6h6M4.5 10A8 8 0 1 1 6 16.5",
  arrow: "M5 12h14M13 6l6 6-6 6",
  hand: "M8 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V10m0-.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.5a5 5 0 0 1-4.2-2.3L4 14.5a1.5 1.5 0 0 1 2.4-1.8L8 14.5",
  terminal: "M3 4h18v16H3zM7 9l3 3-3 3M12 15h5",
  quote: "M5 10h4v5H5zM5 10c0-3 1-4 3-5M14 10h4v5h-4zM14 10c0-3 1-4 3-5",
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  key: "M14 4a6 6 0 1 1-5.2 9L4 17.8V20h3v-2h2v-2h2l1-1A6 6 0 0 1 14 4zM16 8h.01",
  sun: "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size, title, strokeWidth = 1.75, className }: { name: IconName; size?: number; title?: string; strokeWidth?: number; className?: string }) {
  return (
    <svg
      className={["vc-icon", className].filter(Boolean).join(" ")}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      aria-label={title}
      style={size ? { fontSize: size } : undefined}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
