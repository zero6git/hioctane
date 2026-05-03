import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-cyan-400 via-cyan-500 to-violet-500 text-slate-950 font-semibold shadow-[0_0_32px_-4px_rgba(34,211,238,0.45)] hover:shadow-[0_0_40px_-2px_rgba(168,85,247,0.5)] hover:brightness-105",
  secondary:
    "border border-white/15 bg-white/[0.04] text-white backdrop-blur-md hover:border-cyan-400/40 hover:bg-white/[0.07]",
  ghost: "text-white/80 hover:text-white hover:bg-white/[0.06]",
};

type LinkButtonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
  href: string;
  external?: boolean;
};

type NativeButtonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
  href?: undefined;
  external?: undefined;
} & ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    className,
    children,
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 disabled:pointer-events-none disabled:opacity-50 sm:text-base",
    variants[variant],
    className,
  );

  if ("href" in props && props.href) {
    const { href, external } = props;
    return (
      <Link
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </Link>
    );
  }

  const { type = "button", ...rest } = props as NativeButtonProps;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
