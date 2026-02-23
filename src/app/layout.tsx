import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Idecaba Sites",
  description: "Centralized communas sites",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        {/* Hub theme vendor CSS */}
        <link rel="stylesheet" href="/vendor/hub/assets/vendors/bootstrap/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/vendor/hub/assets/css/elements/base/typography.css" />
        {/* Theme base stylesheet (contains a lot of core classes) */}
        <link rel="stylesheet" href="/vendor/hub/style.css" />
        {/* Note: style.css is at theme root in WP. We'll add a copy soon. */}
      </head>
      <body>{children}</body>
    </html>
  );
}
