import Document, { Html, Head, Main, NextScript } from "next/document";

export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <meta name="theme-color" content="#141414" />
          <meta name="author" content="Stackwares" />
          <link rel="icon" href="/favicon.ico" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <link rel="manifest" href="/manifest.json" />
          <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
          <link rel="alternate" type="application/rss+xml" title="Liso Blog RSS" href="/rss.xml" />
          <link rel="describedby" type="text/markdown" title="llms.txt" href="/llms.txt" />
          <link rel="ai-catalog" type="application/json" href="/.well-known/ai-catalog.json" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
