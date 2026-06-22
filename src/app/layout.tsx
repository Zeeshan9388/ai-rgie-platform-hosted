import type { Metadata , Viewport} from "next";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { Providers } from "@/components/providers/Providers";
import VisitorTracker from "@/components/visitors/page";
export const metadata: Metadata = {
  title: "RGIE AI Platform",
  description:
    "Premium SaaS platform for RGIE/AREI AI assistant, document analysis, OCR, and subscriptions.",
  keywords: ["AI", "SaaS", "RGIE", "AREI", "Document Analysis", "OCR"],
  authors: [{ name: "RGIE AI" }],
  creator: "RGIE AI",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <Script
          id="theme-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                } else {
                  document.documentElement.classList.remove('dark')
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full bg-slate-950 text-slate-100 dark:bg-slate-950 dark:text-slate-100" suppressHydrationWarning>
        <Providers>
          <VisitorTracker />
          {children}
        </Providers>
        <Toaster
          position="top-right"
          reverseOrder={false}
        />
      </body>
    </html>
  );
}
