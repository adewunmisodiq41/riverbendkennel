import { useId } from "react";

/** Label above, always visible. Placeholders only show format. */
export function Field({
  label,
  optional = false,
  onDark = false,
  children
}: {
  label: string;
  optional?: boolean;
  onDark?: boolean;
  children: (id: string) => React.ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={`mb-1.5 block text-sm font-bold ${onDark ? "text-paper" : "text-text"}`}>
        {label}
        {optional && <span className={`font-normal ${onDark ? "text-paper/80" : "text-text/70"}`}> (optional)</span>}
      </label>
      {children(id)}
    </div>
  );
}

// line-strong border: 4.36:1 on white, so the field edge passes 3:1.
export const inputClass =
  "block min-h-11 w-full border border-line-strong bg-white px-3 py-2.5 text-base text-text placeholder:text-text/60 transition-colors duration-150 hover:border-text focus:border-text";

export const submitClass =
  "inline-flex min-h-11 min-w-[11rem] items-center justify-center bg-accent px-6 py-3 font-bold text-paper transition-colors duration-200 hover:bg-ink active:translate-y-px disabled:cursor-wait disabled:opacity-70";
