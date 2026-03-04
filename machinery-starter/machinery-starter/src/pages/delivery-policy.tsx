import Head from "next/head";
import MegaMenu from "../components/MegaMenu";

export default function Page() {
  return (
    <>
      <Head>
        <title>Delivery Policy | Machinery Group Ltd</title>
        <meta name="description" content="UK delivery coverage and international shipping guidance." />
      </Head>
      <div style={ maxWidth: 1100, margin: "0 auto", padding: 16 }>
        <MegaMenu />
        <h1 style={ marginTop: 18 }>Delivery Policy</h1>
        <p style={ marginTop: 6 }>UK delivery coverage and international shipping guidance.</p>
      </div>
    </>
  );
}
