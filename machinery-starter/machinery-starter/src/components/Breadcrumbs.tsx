import Link from "next/link";

export default function Breadcrumbs({ path }: { path: string[] }) {
  if (!path || path.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" style={{ margin: "12px 0" }}>
      <Link href="/">Home</Link>
      {path.map((slug, i) => {
        const href = "/category/" + path.slice(0, i + 1).join("/");
        const label = slug
          .replace(/-/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase());
        return (
          <span key={href}>
            {" / "}
            <Link href={href}>{label}</Link>
          </span>
        );
      })}
    </nav>
  );
}