import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site, nav } from "@/lib/site";
import ThemeToggle from "@/components/ThemeToggle";
import RevealObserver from "@/components/RevealObserver";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.brand} — ${site.tagline}`, template: `%s — ${site.brand}` },
  description: site.description,
  openGraph: { siteName: site.brand, type: "website", locale: "ko_KR" },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};
export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f4f2eb" }, { media: "(prefers-color-scheme: dark)", color: "#141413" }],
};

// 첫 화면이 그려지기 전에 테마와 .js 를 정해 깜빡임을 없앤다.
const init = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}document.documentElement.classList.add("js")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const prod = process.env.NODE_ENV === "production";
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: init }} />
        {prod && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} />
            <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.gaId}')` }} />
          </>
        )}
      </head>
      <body>
        <header className="nav">
          <div className="wrap">
            <a className="brand" href="/">{site.brand}</a>
            <nav className="links" aria-label="주 메뉴">
              {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
            </nav>
            <ThemeToggle />
          </div>
        </header>
        <main>{children}</main>
        <footer className="site">
          <div className="wrap">
            <span>© {new Date().getFullYear()} {site.brand}</span>
            <span><a href={site.github}>GitHub</a> · <a href="/feed.xml">RSS</a></span>
          </div>
        </footer>
        <RevealObserver />
      </body>
    </html>
  );
}
