import { ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { formatFcfa, GROUP_PRICE_FCFA } from "@/lib/offer";

const TONES = { orange: "cta-orange", paper: "cta-paper", glass: "cta-glass" } as const;

type Look = {
  tone?: keyof typeof TONES;
  size?: "lg" | "sm";
  className?: string;
};

/** The site's action button: icon tile, one or two lines, arrow. Styled by `.cta` in globals.css. */
export function Cta({
  href,
  icon,
  title,
  sub,
  external = false,
  tone = "orange",
  size = "lg",
  className = "",
}: Look & {
  href: string;
  icon: React.ReactNode;
  title: React.ReactNode;
  sub?: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`cta ${TONES[tone]} ${size === "sm" ? "cta-sm" : ""} ${className}`}
    >
      <span aria-hidden className="cta-ico">
        {icon}
      </span>
      <span>
        <span className="cta-title">{title}</span>
        {sub ? <span className="cta-sub">{sub}</span> : null}
      </span>
      <span aria-hidden className="cta-go">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </a>
  );
}

/** Access to the WhatsApp group: paid, so it goes through our own page. */
export function GroupButton({
  title = "Rejoindre le groupe",
  sub = `WhatsApp, ${formatFcfa(GROUP_PRICE_FCFA)}`,
  ...look
}: Look & { title?: React.ReactNode; sub?: React.ReactNode }) {
  return <Cta href="/groupe" icon={<WhatsAppIcon />} title={title} sub={sub} {...look} />;
}

/** Stops "e-book" from breaking across two lines. */
export function keepHyphens(text: string) {
  return text.replace(/-/g, "\u2011");
}

/** Section number + label, like the chapter pages of the brand guide. */
export function SectionLabel({
  n,
  children,
  dark = false,
}: {
  n: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center gap-4">
      <span
        aria-hidden
        className="outline-text font-display font-bold text-5xl sm:text-6xl leading-none"
        style={{ "--stroke": dark ? "rgb(255 255 255 / 0.55)" : "var(--orange)" } as React.CSSProperties}
      >
        {n}
      </span>
      <span className={`slashes ${dark ? "text-white" : "text-ink"}`}>{children}</span>
    </div>
  );
}
