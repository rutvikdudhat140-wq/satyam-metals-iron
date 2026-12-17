import type { Metadata } from "next";
import "./globals.css";
import "./satyam.css";

export const metadata: Metadata = {
  title: "SATYAM Metals Experience",
  description:
    "SATYAM Scrap & Metal Waste Trading LLC — global metal and scrap trading. Built on trust, driven by value.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="m-0 p-0 overflow-x-hidden bg-[#090A0B] text-[#F5F5F3] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
