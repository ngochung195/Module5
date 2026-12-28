import type { ReactNode } from "react";
import Toolbar from "./Toolbar";

// Định nghĩa kiểu dữ liệu (Props) cho component Layout
// children: là toàn bộ nội dung JSX của từng trang (Home, Blog, About) được truyền vào bên trong <Layout>...</Layout>
interface LayoutProps {
  children: ReactNode;
}

/**
 * Component <Layout> dùng chung cho toàn bộ ứng dụng.
 * - Hiển thị thanh <Toolbar /> cố định ở phía trên.
 * - Hiển thị vùng nội dung động {children} của từng trang ở phía dưới.
 */
export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      {/* Thanh điều hướng cố định ở trên cùng */}
      <Toolbar />

      {/* Vùng hiển thị nội dung chính của từng trang (Home, Blog, About) */}
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-10">
        {children}
      </main>

      {/* Footer đơn giản giúp phân tách rõ bố cục trang */}
      <footer className="border-t border-zinc-200 py-6 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        Bài tập Next.js Routing &amp; Navigation Toolbar
      </footer>
    </div>
  );
}
