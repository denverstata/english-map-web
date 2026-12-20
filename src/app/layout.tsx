import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "English Map | Masterclass & Navigate Your English",
  description:
    "Bangun pondasi bahasa Inggris yang kuat dari nol dalam 12 pertemuan live class interaktif + akses penuh LMS bersama English Map.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-brand-blue-white dark:bg-slate-950 flex flex-col min-h-full">
        {children}
      </body>
    </html>
  );
}
