import type { Metadata } from "next";
import { Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant"
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins"
});

export const metadata: Metadata = {
  title: "Nygta Wedding Gallery | Premium Wedding Documentation",
  description: "Capture every smile, every tear, and every beautiful moment of your special day with elegance and passion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${cormorant.variable} ${poppins.variable} font-body antialiased bg-primary text-textPrimary`}>
        {children}
      </body>
    </html>
  );
}
