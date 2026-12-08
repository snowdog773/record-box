// app/layout.tsx
import React from "react";
import "@/app/globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BRAND } from "@/lib/brand/config";
import { THEME } from "@/lib/theme/config";

export const metadata = {
  title: BRAND.name,
  description: BRAND.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${THEME.shell.body} antialiased font-sans`}>
        <div className={`min-h-screen flex flex-col ${THEME.shell.background}`}>
          <Header />

          <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto w-full">
            {children}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
