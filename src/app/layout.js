import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata = {
  title: "We Empower Businesses Turn Technology into Growth Tool",
  description: "We Work With Businesses to Craft Technology Solutions that suit their Needs and Impacts their Businesses",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}