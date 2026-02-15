import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import BottomNav from "@/components/ui/BottomNav";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Gentle Finance",
  description: "A calm, supportive expense tracker — no judgment, just small nudges.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} font-sans antialiased`}>
        <div className="mx-auto min-h-screen max-w-[448px] pb-20">
          {children}
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
