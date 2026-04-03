import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Travel Fusion CRM | All-In-One CRM Solution",
  description: "Manage, Track, And Scale Sales with Travel Fusion CRM. The most professional and polished CRM for your business.",
  icons: {
    icon: "/crm-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

