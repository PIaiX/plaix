import Image from "next/image";
import { getArticleCover, type ArticleCover as CoverKey } from "@/lib/articles";

export function ArticleCover({
  cover,
  alt = "",
  sizes = "(max-width: 767px) 92vw, 760px",
}: {
  cover: CoverKey;
  alt?: string;
  sizes?: string;
}) {
  return (
    <Image
      src={getArticleCover(cover)}
      alt={alt}
      fill
      sizes={sizes}
      style={{ objectFit: "cover" }}
      className="article-cover-img"
    />
  );
}
