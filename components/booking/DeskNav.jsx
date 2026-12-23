import Link from "next/link";
export const DeskNav = ({ at }) => <nav className="bk-nav" aria-label="Desk">{[["/desk", "Jobs"], ["/desk/new", "Phone booking"], ["/desk/notaries", "Notaries"]].map(([h, t]) => <Link key={h} href={h} className={at === h ? "on" : ""} aria-current={at === h ? "page" : undefined}>{t}</Link>)}</nav>;
