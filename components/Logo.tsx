/** The mark: a carved block with three gouge cuts over a woven wave. */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="logo">
      <rect width="40" height="40" rx="6" fill="#1F2A5C" />
      <path d="M8 28 Q14 20 20 28 T32 28" fill="none" stroke="#F4F2EC" strokeWidth="3" strokeLinecap="round" />
      <path d="M12 10 V20 M20 10 V20 M28 10 V20" stroke="#C8502A" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
