import type { ReactNode } from "react";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  className?: string;
  /** Extra content rendered under the text (buttons etc.). */
  children?: ReactNode;
  size?: "md" | "lg";
};

export default function SectionHeader({
  eyebrow,
  title,
  accent,
  text,
  className = "",
  children,
  size = "md",
}: SectionHeaderProps) {
  const sizing =
    size === "lg"
      ? "text-[2.5rem] sm:text-5xl lg:text-[4.25rem]"
      : "text-[2.1rem] sm:text-5xl lg:text-[3.4rem]";
  return (
    <div className={className}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <SplitHeading text={title} accent={accent} className={`display mt-5 ${sizing}`} />
      {text && (
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted md:text-lg">{text}</p>
        </Reveal>
      )}
      {children && <Reveal delay={0.25} className="mt-8">{children}</Reveal>}
    </div>
  );
}
