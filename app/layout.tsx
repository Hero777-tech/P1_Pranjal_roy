import type { Metadata } from "next";
import { Pacifico } from "next/font/google";
import "./globals.css";

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pacifico",
});

export const metadata: Metadata = {
  title: "Pranjal Roy | Creative Designer",
  description: "Personal portfolio of Pranjal Roy, a creative designer based in New York.",
  icons: {
    icon: '/images/favicon-32x32.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${pacifico.variable}`}>
      <body className="font-geist">{children}</body>
    </html>
  );
}