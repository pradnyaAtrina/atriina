/** The Atrina mark: a dot (a department) with a capsule arrow (AI) above it. */
export default function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="20 0 218 256" aria-hidden="true">
      <g data-part="arrow" fill="none" strokeWidth="84" strokeLinecap="round">
        <path data-part="left" d="M66 107L129 44" />
        <path data-part="right" d="M129 44L191 106" />
      </g>
      <circle data-part="dot" cx="129" cy="211" r="43" />
    </svg>
  );
}
