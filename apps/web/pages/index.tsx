import Head from "next/head";
import { SceneLoader } from "../components";
import { useEffect, useState } from "react";
import { NoScriptWarning } from "@/components/noscript/NoScript";
import { Analytics } from "@vercel/analytics/react"

const focusedTitle = "Jainil Rana - Portfolio";
const blurredTitle = "👀 Jainil Rana - Portfolio";

export default function Web() {
  const [title, setTitle] = useState("Jainil Rana - Portfolio");

  function onVisibilityChange() {
    const title = document.visibilityState === 'visible' ? focusedTitle : blurredTitle;

    setTitle(title);
  }

  useEffect(() => {
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    }

  }, []);

  return (
    <>
      <Head>
        <title>{title}</title>

        <meta name="description" content="Portfolio website of Jainil Rana" />

        <meta property="og:title" content="Jainil Rana - Portfolio" />
        <meta property="og:description" content="Portfolio website of Jainil Rana" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://joeyderuiter.me/assets/thumbnail.png" />
        <meta property="og:url" content="https://joeyderuiter.me/" />
        
        <meta property="twitter:image" content="https://joeyderuiter.me/assets/thumbnail.png"/>
        <meta property="twitter:card" content="summary_large_image"/>
        <meta property="twitter:title" content="Jainil Rana's portfolio"/>
        <meta property="twitter:description" content="Portfolio website of Jainil Rana"/>
        <meta property="og:site_name" content="Jainil Rana's portfolio"></meta>

        <link rel="icon" type="image/x-icon" href="favicon.ico" />
      </Head>
      <NoScriptWarning />
      <SceneLoader />
      <Analytics />
    </>
  );
}
