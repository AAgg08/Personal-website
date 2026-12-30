import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from './Icons';
import { useRevealOnce } from '../hooks/useMotion';

interface PillButtonProps {
  children: ReactNode;
  variant?: 'dark' | 'light' | 'outline';
  withArrow?: boolean;
  arrow?: 'right' | 'up-right';
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function PillButton({
  children,
  variant = 'dark',
  withArrow = false,
  arrow = 'right',
  onClick,
  href,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
}: PillButtonProps) {
  const variantClasses =
    variant === 'dark'
      ? 'bg-[#0a0a0a] text-white'
      : variant === 'light'
        ? 'bg-[#f1f0ee] text-[#111111]'
        : 'border border-[#e6e5e2] bg-transparent text-[#111111]';

  const badgeClasses =
    variant === 'dark' ? 'bg-white text-[#0a0a0a]' : 'bg-[#0a0a0a] text-white';

  const paddingClasses = withArrow
    ? 'py-[0.375rem] pl-[1.5rem] pr-[0.375rem]'
    : 'py-[0.875rem] px-[1.75rem]';

  const innerContent = (
    <span
      className={`pill-btn-inner inline-flex items-center gap-[0.75rem] whitespace-nowrap shrink-0 rounded-full text-[0.875rem] font-medium leading-none ${variantClasses} ${paddingClasses}`}
    >
      <span>{children}</span>
      {withArrow && (
        <span
          className={`grid h-[2.25rem] w-[2.25rem] shrink-0 place-items-center rounded-full text-[1rem] ${badgeClasses}`}
          aria-hidden="true"
        >
          <span
            className={`pill-btn-arrow inline-flex ${
              arrow === 'up-right' ? 'pill-btn-arrow--up-right' : 'pill-btn-arrow--right'
            }`}
          >
            {arrow === 'up-right' ? <ArrowUpRight /> : <ArrowRight />}
          </span>
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick();
          }
        }}
        aria-label={ariaLabel}
        className={`pill-btn-root inline-block rounded-full ${className}`}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`pill-btn-root inline-block rounded-full disabled:cursor-not-allowed disabled:opacity-70 ${className}`}
    >
      {innerContent}
    </button>
  );
}

interface EyebrowProps {
  children: ReactNode;
  tone?: 'dark' | 'light';
  bordered?: boolean;
  className?: string;
}

export function Eyebrow({
  children,
  tone = 'dark',
  bordered = false,
  className = '',
}: EyebrowProps) {
  const toneClasses = tone === 'light' ? 'text-white/70' : 'text-[#111111]/70';
  const dotClasses = tone === 'light' ? 'bg-white/60' : 'bg-[#111111]/50';
  const borderClasses = bordered
    ? 'border border-[#e6e5e2] rounded-full px-[1rem] py-[0.375rem]'
    : '';

  return (
    <span
      className={`inline-flex items-center gap-[0.5rem] text-[0.875rem] font-medium leading-tight ${toneClasses} ${borderClasses} ${className}`}
    >
      <span
        className={`h-[0.375rem] w-[0.375rem] shrink-0 rounded-full ${dotClasses}`}
        aria-hidden="true"
      />
      <span>{children}</span>
    </span>
  );
}

interface TagChipProps {
  children: ReactNode;
  className?: string;
}

export function TagChip({ children, className = '' }: TagChipProps) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border border-white/25 px-[1rem] py-[0.5rem] text-[0.875rem] leading-none text-white ${className}`}
    >
      {children}
    </span>
  );
}

interface AnimatedLinkProps {
  children: ReactNode;
  href: string;
  onClick?: () => void;
  variant?: 'footer' | 'legal';
  className?: string;
}

export function AnimatedLink({
  children,
  href,
  onClick,
  variant = 'footer',
  className = '',
}: AnimatedLinkProps) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`animated-link-root inline-flex ${className}`}
    >
      <span className={variant === 'legal' ? 'hover-link-legal' : 'hover-link-footer'}>
        {children}
      </span>
    </a>
  );
}

interface RevealProps {
  children: ReactNode;
  enabled?: boolean;
  delay?: number;
  duration?: number;
  y?: number;
  scaleFrom?: number;
  targetOpacity?: number;
  easing?: string;
  className?: string;
  style?: CSSProperties;
}

export function Reveal({
  children,
  enabled = true,
  delay = 0,
  duration = 800,
  y = 0,
  scaleFrom = 1,
  targetOpacity = 1,
  easing = 'cubic-bezier(0.16, 1, 0.3, 1)',
  className = '',
  style,
}: RevealProps) {
  const { ref, visible } = useRevealOnce<HTMLDivElement>(enabled);

  const transformInitial = `translate3d(0, ${y}px, 0)${scaleFrom !== 1 ? ` scale(${scaleFrom})` : ''}`;
  const transformVisible = `translate3d(0, 0, 0)${scaleFrom !== 1 ? ' scale(1)' : ''}`;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? targetOpacity : 0,
        transform: visible ? transformVisible : transformInitial,
        transition: `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`,
        willChange: 'opacity, transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

interface LineRevealProps {
  lines: string[];
  enabled?: boolean;
  delay?: number;
  lineStagger?: number;
  className?: string;
}

export function LineReveal({
  lines,
  enabled = true,
  delay = 0,
  lineStagger = 100,
  className = '',
}: LineRevealProps) {
  const { ref, visible } = useRevealOnce<HTMLSpanElement>(enabled);

  return (
    <span ref={ref} className={`block ${className}`}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="reveal-line-clip">
          <span
            className={`reveal-line-inner ${visible ? 'is-visible' : ''}`}
            style={{
              transitionDelay: `${delay + i * lineStagger}ms`,
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}

interface WordSegment {
  text: string;
  className?: string;
}

interface WordRevealProps {
  segments: WordSegment[];
  enabled?: boolean;
  wordStagger?: number;
  delay?: number;
}

export function WordReveal({
  segments,
  enabled = true,
  wordStagger = 35,
  delay = 0,
}: WordRevealProps) {
  const { ref, visible } = useRevealOnce<HTMLSpanElement>(enabled);

  let wordCounter = 0;

  return (
    <span ref={ref}>
      {segments.map((segment, sIdx) => {
        const words = segment.text.split(/\s+/).filter(Boolean);
        return (
          <span key={sIdx} className={segment.className}>
            {words.map((word, wIdx) => {
              const currentIndex = wordCounter++;
              return (
                <span key={`${sIdx}-${wIdx}`} className="inline">
                  <span
                    className={`reveal-word-inner ${visible ? 'is-visible' : ''}`}
                    style={{
                      transitionDelay: `${delay + currentIndex * wordStagger}ms`,
                    }}
                  >
                    {word}
                  </span>{' '}
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
