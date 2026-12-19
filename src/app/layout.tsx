import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "سوّقها صح | سيارتك تستاهل تسويق صح",
  description:
    "منصة سعودية تجمع المعارض والمسوقين لتسهيل تسويق السيارات وإدارة الإعلانات.",
  applicationName: "سوّقها صح",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
