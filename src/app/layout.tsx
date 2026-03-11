import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import NextAuthProvider from "@/components/NextAuthProvider";
import Header from "@/components/Header";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DevPortfolio AI - Build While You Code",
  description: "Generate a professional developer portfolio from your GitHub repositories with AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased min-h-screen bg-background text-foreground`}
        suppressHydrationWarning={true}
      >
        <ThemeProvider>
          <NextAuthProvider>
            <div className="relative flex min-h-screen flex-col overflow-hidden">
              {/* Abstract Glassmorphism Background Blobs */}
              <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[50%] rounded-full bg-primary/20 blur-[120px] pointer-events-none z-0 mix-blend-screen animate-pulse duration-10000" />
              <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[40%] rounded-full bg-accent/20 blur-[120px] pointer-events-none z-0 mix-blend-screen" />
              
              <div className="relative z-10 flex min-h-screen flex-col w-full">
                <Header />
                <main className="flex-1">{children}</main>
                <footer className="border-t border-border/10 py-8 glass">
                  <div className="container mx-auto px-4 text-center text-sm text-muted-foreground font-medium">
                    <p>© {new Date().getFullYear()} DevPortfolio AI. All rights reserved.</p>
                  </div>
                </footer>
              </div>
            </div>
          </NextAuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
