import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Astra Technical SEO",
    template: "%s · Astra Technical SEO",
  },
  description:
    "Premium technical SEO for high-growth teams. Fix crawlability, speed, structured data, and site architecture—so revenue scales with search.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
