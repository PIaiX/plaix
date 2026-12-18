import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AbstractBackground } from "@/components/art/AbstractBackground";

export function CtaBanner({
  id,
  title,
  text,
  buttonLabel = "Оставить заявку",
  href = "/brief",
}: {
  id: string;
  title: string;
  text?: string;
  buttonLabel?: string;
  href?: string;
}) {
  return (
    <section className="cta-banner cta-banner--page" aria-label="Оставить заявку">
      <AbstractBackground id={id} tone="cta" />
      <div className="cta-banner__content">
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        <div className="cta-banner__actions">
          <Link className="btn btn--outline-lime" href={href}>
            {buttonLabel}
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link className="text-link" href="/contacts">
            или связаться напрямую
          </Link>
        </div>
      </div>
    </section>
  );
}
