import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pro Fitness | Premium Unisex Gym in Nawabganj, Kanpur",
  description:
    "Pro Fitness - Kanpur's premier unisex gym with modern equipment, professional trainers, and world-class facilities. Located at Nawabganj, Kanpur.",
  keywords:
    "gym, fitness, Kanpur, Nawabganj, Pro Fitness, unisex gym, personal training, weight training",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Oswald:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
