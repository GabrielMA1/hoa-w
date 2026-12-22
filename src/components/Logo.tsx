export function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="8 8 48 48" className={className} aria-hidden="true">
      <path fill="currentColor" d="M8 8h15v14h18V8h15v48H41V42a9 9 0 0 0-18 0v14H8z" />
    </svg>
  );
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-[22px] w-[22px]" />
      <span className="text-[19px] leading-none font-semibold tracking-[-0.035em]">HallOfAccs</span>
    </span>
  );
}
