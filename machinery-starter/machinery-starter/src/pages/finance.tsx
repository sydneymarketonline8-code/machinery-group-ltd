import Head from "next/head";
import MegaMenu from "../components/MegaMenu";

export default function Page() {
  return (
    <>
      <Head>
        <title>Finance | Machinery Group Ltd</title>
        <meta name="description" content="UK finance options and payment methods for domestic and international buyers." />
      </Head>
      <div style={ maxWidth: 1100, margin: "0 auto", padding: 16 }>
        <MegaMenu />
        <h1 style={ marginTop: 18 }>Finance</h1>
        <p style={ marginTop: 6 }>UK finance options and payment methods for domestic and international buyers.</p>
      </div>
    </>
  );
}
