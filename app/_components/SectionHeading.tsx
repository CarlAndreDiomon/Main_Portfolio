import type { LucideIcon } from "lucide-react";

type SectionHeadingProps = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  description: string;
};

export default function SectionHeading({
  icon: Icon,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <header className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
      <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-(--button-accent-border) bg-(--button-accent-background) px-3.5 py-1.5 text-xs font-semibold tracking-wide text-(--button-accent-text)">
        <Icon aria-hidden="true" className="size-4" />
        {eyebrow}
      </span>
      <h2 className="mb-4 text-3xl font-bold tracking-tight text-(--text-primary) sm:text-4xl">
        {title}
      </h2>
      <p className="text-base leading-relaxed text-(--text-secondary) sm:text-lg">
        {description}
      </p>
    </header>
  );
}
