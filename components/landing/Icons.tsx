// One consistent set of thin line icons.
const P = {
  continuity: "M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20v-4.7h4.7",
  transparency: "M2.5 12S6 5.5 12 5.5 21.500 12 21.500 12 18 18.500 12 18.500 2.5 12 2.5 12ZM12 9.200a2.800 2.800 0 1 0 0 5.600 2.800 2.800 0 0 0 0-5.600Z",
  progress: "M4 19h16M6.500 19v-4.500M12 19V10M17.500 19V5",
  performance: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7",
  check: "M4.500 12.500 9.500 17.500 19.500 7",
  classes: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
  calendar: "M4 6.500h16V20H4zM4 10.500h16M8.500 3.500v5M15.500 3.500v5",
  fees: "M6 3.500h12V20.500l-3-1.800-3 1.800-3-1.800-3 1.800zM9 8.500h6M9 12.500h6",
  teacher: "M12 4a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7ZM5 20c.8-4 3.400-6 7-6s6.200 2 7 6",
  one: "M12 3.500 20.500 8 12 12.500 3.500 8zM6.500 10v5c1.500 1.700 3.300 2.500 5.500 2.500s4-.8 5.500-2.500v-5",
  phone: "M8 2.500h8a1.500 1.500 0 0 1 1.500 1.500v16a1.500 1.500 0 0 1-1.500 1.500H8A1.500 1.500 0 0 1 6.500 20V4A1.500 1.500 0 0 1 8 2.500ZM10.500 18.500h3",
  pin: "M12 21s6.500-5.700 6.500-11a6.500 6.500 0 1 0-13 0c0 5.300 6.500 11 6.500 11ZM12 7.800a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400Z",
} as const;

export type IconName = keyof typeof P;

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={P[name]} />
    </svg>
  );
}
