import type { ReactNode } from "react";
import { AbstractBackground } from "@/components/art/AbstractBackground";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export function PageHero({
  id,
  breadcrumbs,
  eyebrow,
  title,
  lead,
  children,
}: {
  id: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <AbstractBackground id={id} />
      <div className="page-hero__content">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
