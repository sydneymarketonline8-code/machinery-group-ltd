import Head from "next/head";
import MegaMenu from "../components/MegaMenu";

export default function Page() {
  return (
    <>
      <Head>
        <title>Export Services | Machinery Group Ltd</title>
        <meta name="description" content="Worldwide shipping support, export documentation, and logistics options." />
      </Head>
      <div style={ maxWidth: 1100, margin: "0 auto", padding: 16 }>
        <MegaMenu />
        <h1 style={ marginTop: 18 }>Export Services</h1>
        <p style={ marginTop: 6 }>Worldwide shipping support, export documentation, and logistics options.</p>
      </div>
    </>
  );
}
