import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import { profile, site } from "@/lib/content";

const title = `${profile.name} | English Major & Public Speaker`;
const description = profile.intro;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title, description,
  openGraph: { title, description, type: "website", url: site.url },
  twitter: { card: "summary", title, description },
  robots: { index: true, follow: true },
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Person", name: profile.name, url: site.url,
    email: profile.email, affiliation: { "@type": "CollegeOrUniversity", name: profile.university },
    sameAs: Object.values(profile.links).filter(Boolean),
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2">Skip to content</a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
