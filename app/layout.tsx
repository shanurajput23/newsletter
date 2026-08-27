import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "India 2014–Present | A Documented Record",
  description:
    "An evidence-tiered digital archive of Narendra Modi's tenure and India's development trajectory since 2014 — schemes, projects, statistics, and disputes, every claim sourced.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <SiteNav />
        <div className="site-shell">
          <main>{children}</main>
          <footer className="border-t border-line bg-[#f0e7dc] mt-16">
            <div className="max-w-content mx-auto px-4 md:px-6 py-10 text-sm text-slate space-y-3">
              <p>
                This is an independently operated informational website and is not
                affiliated with, authorized by, or endorsed by the Government of
                India, the Prime Minister&rsquo;s Office, or any political party.
              </p>
              <p>
                We distinguish documented facts, government claims, independently
                verified findings, editorial interpretation, and contested claims.
                Sources are cited for every statistic. See our{" "}
                <a href="/methodology" className="text-saffron underline underline-offset-2 hover:text-ink">
                  methodology
                </a>
                .
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
