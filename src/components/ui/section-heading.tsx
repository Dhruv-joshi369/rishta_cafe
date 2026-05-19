import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p className="mb-4 font-ui text-xs font-semibold uppercase tracking-[0.36em] text-gold">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">{title}</h2>
      {description ? <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">{description}</p> : null}
    </div>
  );
}
