import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gaurav & Ruchika — Wedding Invitation",
  description:
    "Mrs. Suneeta Agrawal & Mr. Shrikrishna Agrawal cordially invite you to celebrate the wedding ceremony of Gaurav & Ruchika on 25th January 2027 at Imagine Resort, Lucknow.",
  openGraph: {
    title: "Gaurav & Ruchika — Wedding Invitation",
    description:
      "Join us from 22nd to 26th January 2027 at Imagine Resort, Lucknow.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gaurav & Ruchika — Wedding Invitation",
    description:
      "Join us from 22nd to 26th January 2027 at Imagine Resort, Lucknow.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
