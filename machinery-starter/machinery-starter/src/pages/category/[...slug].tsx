import { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Image from "next/image";
import categories from "../../data/categories.json";
import MegaMenu from "../../components/MegaMenu";
import Breadcrumbs from "../../components/Breadcrumbs";

type FAQ = { question: string; answer: string };
type Node = {
  slug: string;
  name: string;
  seoTitle?: string;
  seoDescription?: string;
  heroImage?: string;
  heroSubtitle?: string;
  features?: string[];
  faq?: FAQ[];
  subcategories?: Node[];
  children?: Node[];
};

function getKids(node: Node): Node[] {
  if (node.subcategories && node.subcategories.length) return node.subcategories;
  if (node.children && node.children.length) return node.children;
  return [];
}

function findNode(path: string[], nodes: Node[]): Node | null {
  if (!path.length) return null;
  const [head, ...rest] = path;
  const match = nodes.find((n) => n.slug === head);
  if (!match) return null;
  if (rest.length === 0) return match;
  return findNode(rest, getKids(match));
}

function collectPaths(nodes: Node[], parents: string[] = []): string[][] {
  const out: string[][] = [];
  for (const n of nodes) {
    const current = [...parents, n.slug];
    out.push(current);
    const kids = getKids(n);
    if (kids.length) out.push(...collectPaths(kids, current));
  }
  return out;
}

export default function CategoryPage({
  category,
  breadcrumbPath,
}: {
  category: Node;
  breadcrumbPath: string[];
}) {
  if (!category) return <p>Category not found</p>;

  const title = category.seoTitle || `${category.name} | Machinery Group Ltd`;
  const desc =
    category.seoDescription ||
    `Browse ${category.name} supplied in the UK with worldwide export available.`;

  const kids = getKids(category);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <meta property="og:type" content="website" />
      </Head>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
        <MegaMenu />
        <Breadcrumbs path={breadcrumbPath} />

        <header style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr" }}>
          <h1 style={{ margin: "12px 0 0" }}>{category.name}</h1>
          {category.heroSubtitle && (
            <p style={{ margin: 0, fontSize: 16 }}>{category.heroSubtitle}</p>
          )}
          {category.heroImage && (
            <div style={{ position: "relative", width: "100%", height: 320 }}>
              <Image
                src={category.heroImage}
                alt={category.name}
                fill
                style={{ objectFit: "cover", borderRadius: 12 }}
                priority
              />
            </div>
          )}
        </header>

        {category.features && category.features.length > 0 && (
          <section style={{ marginTop: 24 }}>
            <h2>Why choose {category.name}?</h2>
            <ul>
              {category.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
        )}

        {kids.length > 0 && (
          <section style={{ marginTop: 24 }}>
            <h2>Browse {category.name}</h2>
            <ul style={{ columns: 2, columnGap: 24 }}>
              {kids.map((k) => (
                <li key={k.slug} style={{ breakInside: "avoid" }}>
                  <a href={`/category/${[...breadcrumbPath, k.slug].join("/")}`}>
                    {k.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {category.faq && category.faq.length > 0 && (
          <section style={{ marginTop: 24 }}>
            <h2>Frequently asked questions</h2>
            {category.faq.map((q) => (
              <details key={q.question} style={{ marginBottom: 10 }}>
                <summary style={{ cursor: "pointer", fontWeight: 600 }}>
                  {q.question}
                </summary>
                <p style={{ marginTop: 8 }}>{q.answer}</p>
              </details>
            ))}
          </section>
        )}

        <section style={{ marginTop: 28, padding: 16, border: "1px solid #ddd", borderRadius: 12 }}>
          <h2 style={{ marginTop: 0 }}>UK supply + worldwide export</h2>
          <p style={{ marginBottom: 12 }}>
            Need UK delivery or international shipping? Request a quote and we’ll confirm availability,
            pricing, and shipping options.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="/contact" style={{ padding: "10px 14px", border: "1px solid #111", borderRadius: 10 }}>
              Request a quote
            </a>
            <a href="/export-services" style={{ padding: "10px 14px", border: "1px solid #111", borderRadius: 10 }}>
              Export services
            </a>
          </div>
        </section>
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = collectPaths((categories as unknown) as Node[]).map((p) => ({
    params: { slug: p },
  }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slugArr = (params?.slug as string[]) || [];
  const category = findNode(slugArr, (categories as unknown) as Node[]);
  return {
    props: {
      category,
      breadcrumbPath: slugArr,
    },
  };
};