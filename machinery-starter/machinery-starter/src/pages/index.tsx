import Head from "next/head";
import MegaMenu from "../components/MegaMenu";
import categories from "../data/categories.json";

export default function Home() {
  return (
    <>
      <Head>
        <title>Machinery Group Ltd | Machinery for Sale UK & Export Worldwide</title>
        <meta
          name="description"
          content="Browse machinery categories supplied in the UK with worldwide export support. Request a quote or buy now where available."
        />
      </Head>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
        <MegaMenu />
        <h1 style={{ marginTop: 18 }}>Machinery for Sale UK & Export Worldwide</h1>
        <p style={{ marginTop: 6 }}>
          This is your starter template. Categories are driven by <code>src/data/categories.json</code>.
        </p>

        <h2 style={{ marginTop: 24 }}>Top categories</h2>
        <ul style={{ columns: 2, columnGap: 24 }}>
          {(categories as any[]).map((c) => (
            <li key={c.slug}>
              <a href={`/category/${c.slug}`}>{c.name}</a>
            </li>
          ))}
        </ul>

        <p style={{ marginTop: 24 }}>
          Next steps: add real images under <code>public/images</code>, then adjust SEO copy/FAQs per category.
        </p>
      </div>
    </>
  );
}