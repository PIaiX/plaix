const technologies = [
  { label: "React", icon: "react.svg" },
  { label: "Next.js", icon: "nextdotjs.svg" },
  { label: "React Native", icon: "react.svg" },
  { label: "TypeScript", icon: "typescript.svg" },
  { label: "Node.js", icon: "nodedotjs.svg" },
  { label: "Express", icon: "express.svg" },
  { label: "NestJS", icon: "nestjs.svg" },
  { label: "PostgreSQL", icon: "postgresql.svg" },
  { label: "MongoDB", icon: "mongodb.svg" },
  { label: "Vue", icon: "vuedotjs.svg" },
  { label: "Yii", icon: "yii.svg" },
  { label: "Docker", icon: "docker.svg" },
];

export function StackLogos() {
  return (
    <ul
      className="stack-logos"
      aria-label={`Технологии: ${technologies.map((item) => item.label).join(", ")}`}
    >
      {technologies.map((item) => (
        <li className="tech-badge" key={item.label}>
          <img
            src={`/images/tech/${item.icon}`}
            alt=""
            width={30}
            height={30}
            loading="lazy"
            decoding="async"
          />
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
