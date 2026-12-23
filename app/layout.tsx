import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Google_Sans } from "next/font/google";

// Site-wide typeface: Google Sans (variable, 400–700)
const googleSans = Google_Sans({
  subsets: ["latin"],
  variable: "--font-google-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harin Dulneth",
  description: "Harin Dulneth's portfolio",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Harin Dulneth",
  },
  formatDetection: {
    telephone: false,
  },
  // Site icon "H.": a black tile with a white H and a period in the headline's gradient
  icons: {
    icon: [
      { url: "/favicon/harin-mark-96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon/harin-mark.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon/harin-mark.ico",
    apple: "/favicon/harin-mark-apple-180.png",
  }
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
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
    <html lang="en">
      <body className={`${googleSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
