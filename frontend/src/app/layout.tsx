// Importing the necessary modules 
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

// Setting the fonts 
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins', 
});

// Setting the meta-data 
export const metadata: Metadata = {
  title: "Bandits Application",
  description: "A survelliance app for bandits",
};

// Exporting the root layout 
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.className} h-full antialiased`}
    >
      <body className="h-full bg-[#0E1116]">{children}</body>
    </html>
  );
}
