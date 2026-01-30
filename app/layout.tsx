import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TexGu",
  description: "Crypto Quotes -  Explore New Famous Quotes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="h-(--height-header-mobile) md:h-(--height-header) bg-(--color-blue-black)"></div>
        <main className="flex justify-center items-center min-h-screen">{children}</main>
      </body>
    </html>
  );
}
