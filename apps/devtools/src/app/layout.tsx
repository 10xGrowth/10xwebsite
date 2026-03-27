import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { getDocTree, getBacklogFiles } from "@/lib/markdown";
import { DocSidebar } from "@/components/DocSidebar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DevTools — 10xwebsite",
  description: "Developer documentation and backlog viewer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const docTree = getDocTree();
  const backlogFiles = getBacklogFiles();

  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex h-screen">
          <DocSidebar docTree={docTree} backlogFiles={backlogFiles} />
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-4xl mx-auto px-8 py-8">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
