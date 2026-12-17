import type { ReactNode } from "react";

type Props = {
    index: string;
    label: string;
    title: ReactNode;
    intro?: ReactNode;
    id?: string;
    tone?: "light" | "dark";
};

// Felles overskrift for seksjonene: "01 — Om meg", stor tittel og en kort ingress.
export function SectionHeading({
    index,
    label,
    title,
    intro,
    id,
    tone = "light",
}: Props) {
    const dark = tone === "dark";

    return (
        <div className='max-w-3xl'>
            <p
                className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] ${
                    dark ? "text-mist" : "text-ink-soft"
                }`}
            >
                <span className={dark ? "text-signal" : "text-signal-ink"}>
                    {index}
                </span>
                <span
                    aria-hidden='true'
                    className={`h-px w-10 ${dark ? "bg-mist/50" : "bg-line"}`}
                />
                {label}
            </p>

            <h2
                id={id}
                className={`mt-5 text-4xl leading-[1.1] sm:text-5xl ${
                    dark ? "text-paper" : "text-ink"
                }`}
            >
                {title}
            </h2>

            {intro && (
                <p
                    className={`mt-5 max-w-2xl text-lg leading-8 ${
                        dark ? "text-mist" : "text-ink-soft"
                    }`}
                >
                    {intro}
                </p>
            )}
        </div>
    );
}
