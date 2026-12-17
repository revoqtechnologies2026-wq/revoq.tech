import Link from "@/components/ui/LocalLink";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "light" | "ghost-light";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  arrow = true,
  className = "",
  onClick,
}: ButtonLinkProps) {
  const cls = `btn btn-${variant} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowUpRight className="arrow size-[1.05rem]" strokeWidth={2.2} aria-hidden />}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} onClick={onClick}>
      {inner}
    </Link>
  );
}
