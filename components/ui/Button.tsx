import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "text" | "dark";
  className?: string;
  dataCursor?: string;
  onClick?: () => void;
};

export function Button({
  href = "#",
  children,
  variant = "text",
  className = "",
  dataCursor,
  onClick,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary";

  const variants = {
    primary:
      "rounded-sm bg-primary px-5 py-3.5 text-base uppercase tracking-wide text-off-white hover:bg-black",
    text: "text-lg text-primary hover:text-black",
    dark: "rounded bg-black px-6 py-6 text-lg text-primary hover:text-secondary",
  };

  const content = (
    <>
      {children}
      {variant === "text" && <ArrowIcon />}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        data-cursor={dataCursor}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      href={href}
      data-cursor={dataCursor}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {content}
    </Link>
  );
}
