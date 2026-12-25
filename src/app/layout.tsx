import type { Metadata } from "next";
import "./sabbir-os.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://my-protfolio-bice-chi.vercel.app"),
  title: "Md. Sabbir Hossen (Sabbir Roman) — Full-Stack Developer & SaaS Builder",
  description:
    "Portfolio of Md. Sabbir Hossen (Sabbir Roman), a full-stack web developer and SaaS builder from Bangladesh working with React, Next.js, TypeScript, Node.js and MongoDB. Creator of GasHisab, Chamber Serial Lite and StockPilot Pro. Open to remote work.",
  keywords: ["Sabbir Roman","Md Sabbir Hossen","full-stack developer","Next.js","React","TypeScript","SaaS","Bangladesh","GasHisab"],
  authors: [{ name: "Md. Sabbir Hossen" }],
  openGraph: {
    title: "Md. Sabbir Hossen (Sabbir Roman) — Full-Stack Developer & SaaS Builder",
    description: "SABBIR OS — a SaaS-dashboard portfolio: 12 real products, skills, journey and contact. Open to remote work.",
    type: "website",
    images: ["/assets/sabbir.webp"],
  },
  twitter: { card: "summary_large_image", images: ["/assets/sabbir.webp"] },
  icons: { icon: "/assets/sabbir.webp" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
