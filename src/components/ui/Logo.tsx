import { cn } from '@/lib/utils';

interface Props {
  size?: number;
  className?: string;
  withWordmark?: boolean;
  wordmarkClassName?: string;
}

export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={cn('shrink-0 rounded-lg', className)}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="#0A0A0A" />
      <path d="M11 9.5 L23 16 L11 22.5 Z" fill="#F5C400" />
      <circle cx="22" cy="22" r="2.6" fill="#F5C400" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'font-semibold tracking-[-0.02em] leading-none',
        className,
      )}
    >
      <span className="text-text font-[700]">Thumb</span>
      <span className="text-accent font-[800]">IQ</span>
    </span>
  );
}

export default function Logo({ size = 28, className, withWordmark = true, wordmarkClassName }: Props) {
  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <LogoMark size={size} />
      {withWordmark && <Wordmark className={wordmarkClassName} />}
    </div>
  );
}
