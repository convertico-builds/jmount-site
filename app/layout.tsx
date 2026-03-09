import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "J-MOUNT™ | The World's Most Rugged GPS Mount",
  description: "Race proven. Hard Enduro proven. Rugged GPS, phone, and tablet mounts engineered for motocross, hard enduro, and off-road riders. Shop J-MOUNT™.",
  keywords: "GPS mount, motocross, hard enduro, off-road, Garmin Etrex mount, phone mount, tablet mount, J-Mount",
  openGraph: {
    title: "J-MOUNT™ | The World's Most Rugged GPS Mount",
    description: "Race proven. Hard Enduro proven. Built for motocross, hard enduro, and off-road riding.",
    url: "https://j-mount.com",
    siteName: "J-MOUNT™",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700;900&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
