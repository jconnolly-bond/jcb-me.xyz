import type { Metadata } from "next";
import { Roboto, Roboto_Mono } from "next/font/google";

import ThemeProvider from "@/app/components/theme/theme-provider";
import ThemeSwitcher from "@/app/components/theme/theme-switcher";

import "./globals.css";

const robotoSans = Roboto({
  variable: "--font-roboto-sans",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

const TITLE: string = "JCB";
const DESCRIPTION: string = "Jacob Connolly-Bond personal website";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  icons: {
    icon: [
      { url: "/icons/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icons/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/icons/android-chrome-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/icons/android-chrome-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/icons//apple-touch-icon.png",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.jcb-me.xyz/",
    type: "website",
    images: [{ url: "https://www.jcb-me.xyz/site-image-512x512.png", width: 512, height: 512 }],
  },
};

const Layout = ({ children }: LayoutProps<"/">) => (
  <html lang="en" className={`${robotoSans.variable} ${robotoMono.variable}`} suppressHydrationWarning>
    <body className="antialiased font-sans">
      <ThemeProvider enableSystem>
        <ThemeSwitcher className="fixed top-5 right-5" />
        <main>{children}</main>
      </ThemeProvider>
    </body>
  </html>
);

export default Layout;
