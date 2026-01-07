import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Employee Self-Service Hub | ศูนย์รวมบริการพนักงาน",
  description: "ศูนย์รวมบริการพนักงานพร้อม AI Knowledge Base - ค้นหานโยบาย ติดตามสวัสดิการ และ Onboarding",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
