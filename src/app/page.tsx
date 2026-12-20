import Script from "next/script";
import SabbirOS from "@/components/SabbirOS";

export default function Home() {
  return (
    <>
      <SabbirOS />
      <Script src="/sabbir-os.js" strategy="afterInteractive" />
    </>
  );
}
