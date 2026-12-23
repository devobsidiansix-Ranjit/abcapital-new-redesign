import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

type Variant = "primary" | "dark" | "light" | "ghost";

// Base colours per variant. The hover fill and the incoming label colour live in style.css (.hbtn-*).
const variants: Record<Variant, string> = {
  primary: "hbtn-primary text-white",
  dark: "hbtn-dark text-white",
  light: "hbtn-light text-char",
  ghost: "hbtn-ghost",
};

export type ButtonProps = {
  variant?: Variant;
  /** Renders a link: next/link for site paths, a plain anchor for http(s), mailto, tel and uploads. */
  href?: string;
  /** Open the link in a new tab (adds target="_blank" rel="noopener"). */
  external?: boolean;
  /** Draw as a span: for a button that sits inside another link (never interactive itself). */
  as?: "span";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  /** Trailing icon; it sits beside the label and does not slide. */
  icon?: ReactNode;
  /** Let a parent with the `group` class run the hover effect. */
  group?: boolean;
  size?: "md" | "sm";
  className?: string;
  /** The label. Plain text only: it is drawn twice for the roll. */
  children: string;
  [aria: `aria-${string}`]: string | boolean | undefined;
};

const plainHref = (href: string) => /^(https?:|mailto:|tel:)/.test(href) || href.startsWith("/wp-content/");

/**
 * The label twice, as on cuberto.com: on hover the whole label slides up and out while a copy
 * in the hover colour rises from below; the copy is hidden from assistive tech.
 */
function Label({ text }: { text: string }) {
  return (
    <span className="hbtn-t">
      <span className="hbtn-a">{text}</span>
      <span className="hbtn-b" aria-hidden>
        {text}
      </span>
    </span>
  );
}

/**
 * The one button for the site, modelled on cuberto.com: a pill that stretches a touch with an
 * elastic bounce on hover, a dome of colour that rises from the bottom and flattens as it fills,
 * and a label that rolls up to a copy in the fill's contrast colour. Leaving reverses it.
 * Styles live in app/style.css (.hbtn).
 */
export function Button({ variant = "primary", href, external, as, type = "button", disabled, onClick, icon, group, size = "md", className = "", children, ...aria }: ButtonProps) {
  const cls = `hbtn ${variants[variant]} ${size === "sm" ? "hbtn-sm" : ""} ${group ? "hbtn-group" : ""} ${className}`.replace(/\s+/g, " ").trim();
  const inner = (
    <>
      <span className="hbtn-r" aria-hidden>
        <span />
      </span>
      <Label text={children} />
      {icon && <span className="hbtn-i shrink-0">{icon}</span>}
    </>
  );

  if (as === "span") {
    return (
      <span className={cls} {...aria}>
        {inner}
      </span>
    );
  }
  if (href !== undefined) {
    if (external || plainHref(href)) {
      return (
        <a href={href} className={cls} onClick={onClick} {...(external ? { target: "_blank", rel: "noopener" } : {})} {...aria}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} onClick={onClick} {...aria}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} disabled={disabled} onClick={onClick} {...aria}>
      {inner}
    </button>
  );
}
