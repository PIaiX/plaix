import Link from "next/link";
import Image from "next/image";
import { cases } from "@/lib/content";

function ProjectGroup({
  items,
  duplicate = false,
  reverse = false,
}: {
  items: typeof cases;
  duplicate?: boolean;
  reverse?: boolean;
}) {
  const list = reverse ? [...items].reverse() : items;

  return (
    <div className="projects-group" aria-hidden={duplicate || undefined}>
      {list.map((item) =>
        duplicate ? (
          <div className="project-card" key={`dup-${item.slug}`}>
            <Image
              src={item.image}
              alt=""
              width={2700}
              height={1440}
              sizes="(max-width: 767px) 78vw, 405px"
            />
          </div>
        ) : (
          <Link
            className="project-card"
            href={`/cases/${item.slug}`}
            key={item.slug}
            aria-label={`${item.name}: ${item.title}`}
          >
            <Image
              src={item.image}
              alt={`${item.name} — ${item.title}`}
              width={2700}
              height={1440}
              sizes="(max-width: 767px) 78vw, 405px"
            />
          </Link>
        ),
      )}
    </div>
  );
}

export function ProjectsMarquee() {
  return (
    <div className="projects-showcase" aria-label="Проекты Plaix">
      <div className="projects-row">
        <div className="projects-track">
          <ProjectGroup items={cases} />
          <ProjectGroup items={cases} duplicate />
        </div>
      </div>
      <div className="projects-row projects-row--reverse">
        <div className="projects-track">
          <ProjectGroup items={cases} reverse />
          <ProjectGroup items={cases} reverse duplicate />
        </div>
      </div>
    </div>
  );
}
