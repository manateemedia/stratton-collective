import { Photo } from "@/components/ui";
import { TOWN_PHOTOS } from "@/lib/townPhotos";
import { IMG } from "@/lib/images";

const src = (p, w) => (w >= p.w ? `https://upload.wikimedia.org/wikipedia/commons/${p.p}` : `https://upload.wikimedia.org/wikipedia/commons/thumb/${p.p}/${w}px-${p.p.split("/").pop()}`);
const WIDTHS = [500, 960, 1280, 1920]; // sizes Wikimedia serves

export function TownPhoto({ slug, ratio, sizes, priority, className = "" }) {
  const p = TOWN_PHOTOS[slug] || IMG.manateesSpring;
  if (!p.wiki) return <Photo image={p} ratio={ratio} sizes={sizes} priority={priority} className={className} />;
  return <img className={`photo ${className}`} src={src(p, 1280)} srcSet={WIDTHS.filter((w) => w < p.w).map((w) => `${src(p, w)} ${w}w`).join(", ")} sizes={sizes} alt={p.alt} width={1200} height={Math.round(1200 * ratio)} style={{ objectFit: "cover", aspectRatio: priority ? undefined : `1 / ${ratio}` }} loading={priority ? "eager" : "lazy"} decoding="async" />;
}

export function TownCredit({ slug }) {
  const p = TOWN_PHOTOS[slug];
  if (!p || !p.wiki) return null;
  return <p className="small muted">Photo: {p.alt}. <a href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file.replace(/ /g, "_"))}`} rel="nofollow noopener" target="_blank">{p.artist}</a>, {p.license}, via Wikimedia Commons.</p>;
}
