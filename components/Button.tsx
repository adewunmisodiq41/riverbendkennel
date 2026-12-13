import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost";

// primary: the one main action per screen (accent ground, 10.11:1 text).
// secondary: everything else; line-strong border clears 3:1.
const variantClasses: Record<Variant, string> = {
  primary: "bg-accent text-paper hover:bg-ink",
  secondary: "bg-transparent text-text border border-line-strong hover:border-text hover:bg-surface",
  ghost: "bg-transparent text-text underline decoration-line-strong underline-offset-4 hover:decoration-text"
};

export default function Button({
  href,
  children,
  variant = "primary",
  type,
  onClick
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  const classes = `inline-flex min-h-11 items-center justify-center px-6 py-3 font-bold transition-colors duration-200 active:translate-y-px ${variantClasses[variant]}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
