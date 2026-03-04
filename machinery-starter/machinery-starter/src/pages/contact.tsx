import Head from "next/head";
import MegaMenu from "../components/MegaMenu";

export default function Page() {
  return (
    <>
      <Head>
        <title>Contact | Machinery Group Ltd</title>
        <meta name="description" content="Contact us to request a quote, arrange UK delivery, or discuss worldwide export." />
      </Head>
      <div style={ maxWidth: 1100, margin: "0 auto", padding: 16 }>
        <MegaMenu />
        <h1 style={ marginTop: 18 }>Contact</h1>
        <p style={ marginTop: 6 }>Contact us to request a quote, arrange UK delivery, or discuss worldwide export.</p>
      </div>
    </>
  );
}
