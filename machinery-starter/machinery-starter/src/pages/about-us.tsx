import Head from "next/head";
import MegaMenu from "../components/MegaMenu";

export default function Page() {
  return (
    <>
      <Head>
        <title>About Us | Machinery Group Ltd</title>
        <meta name="description" content="UK-based machinery supplier with global export capability." />
      </Head>
      <div style={ maxWidth: 1100, margin: "0 auto", padding: 16 }>
        <MegaMenu />
        <h1 style={ marginTop: 18 }>About Us</h1>
        <p style={ marginTop: 6 }>UK-based machinery supplier with global export capability.</p>
      </div>
    </>
  );
}
