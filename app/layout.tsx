import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'JCB',
  description: 'Jacob Connolly-Bond personal website',
  icons: {
    icon: [
      { url: '/icons/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icons/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/icons/android-chrome-192x192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icons/android-chrome-512x512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/icons//apple-touch-icon.png',
  },
};

const Layout = ({ children }: LayoutProps<"/">) => (
  <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
    <body className="min-h-full flex flex-col">{children}</body>
  </html>
);

export default Layout;
