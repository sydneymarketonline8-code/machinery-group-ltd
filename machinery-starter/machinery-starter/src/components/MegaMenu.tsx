import Link from "next/link";
import categories from "../data/categories.json";

type Node = {
  slug: string;
  name: string;
  subcategories?: Node[];
  children?: Node[];
};

function buildHref(path: string[]) {
  return "/category/" + path.join("/");
}

function MenuNode({ node, path }: { node: Node; path: string[] }) {
  const href = buildHref(path);
  const kids = (node.subcategories && node.subcategories.length > 0)
    ? node.subcategories
    : (node.children && node.children.length > 0)
      ? node.children
      : [];

  return (
    <li>
      <Link href={href}>{node.name}</Link>
      {kids.length > 0 && (
        <ul>
          {kids.map((k) => (
            <MenuNode key={k.slug} node={k} path={[...path, k.slug]} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function MegaMenu() {
  return (
    <nav aria-label="Primary">
      <ul>
        {((categories as unknown) as Node[]).map((cat) => (
          <MenuNode key={cat.slug} node={cat} path={[cat.slug]} />
        ))}
      </ul>
    </nav>
  );
}