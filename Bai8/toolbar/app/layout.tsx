import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// Import component <Layout> dùng chung chứa thanh Toolbar cố định
import Layout from "@/components/Layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata (tiêu đề tab trình duyệt và mô tả SEO) mặc định cho toàn ứng dụng
export const metadata: Metadata = {
  title: "Next.js Navigation Toolbar",
  description: "Ứng dụng Next.js minh họa Routing, Navigation Toolbar và Layout dùng chung",
};

/**
 * RootLayout là layout gốc bắt buộc trong Next.js App Router (app/layout.tsx).
 *
 * Lưu ý sự khác biệt giữa App Router (Next.js hiện đại) và Pages Router (cũ):
 * - Ở Pages Router cũ: bạn phải import <Layout> và bọc thủ công trong từng file (index.js, blog.js, about.js).
 * - Ở App Router (dự án này): chỉ cần bọc {children} bằng <Layout> một lần duy nhất tại đây,
 *   Next.js sẽ tự động áp dụng <Layout> (kèm thanh Toolbar) cho mọi trang (/, /blog, /about)
 *   và KHÔNG render lại Toolbar khi chuyển trang, giúp trải nghiệm mượt mà hơn.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        {/* Bọc toàn bộ nội dung các trang con (children) bên trong component Layout dùng chung */}
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
