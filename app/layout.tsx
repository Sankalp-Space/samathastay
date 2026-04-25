import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

export const metadata: Metadata = {
  title: "Samatha Stay | Wake Up to the Himalayas in Munsiyari",
  description:
    "A peaceful Himalayan homestay in Munsiyari, Uttarakhand. Experience local warmth, breathtaking Panchachuli views, home-cooked meals, and mountain living at Samatha Stay.",
  keywords: [
    "Munsiyari homestay",
    "Himalayan stay",
    "Samatha Stay",
    "mountain homestay Uttarakhand",
    "Panchachuli views",
    "peaceful mountain retreat",
  ],
  openGraph: {
    title: "Samatha Stay | Wake Up to the Himalayas",
    description:
      "Experience authentic Himalayan living at Samatha Stay, Munsiyari",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
