import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WhatsApp AI Zimbabwe | Replies that keep your business moving",
  description:
    "A practical AI assistant for Zimbabwean small businesses. Answer common WhatsApp questions faster and hand complex enquiries to a person.",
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
