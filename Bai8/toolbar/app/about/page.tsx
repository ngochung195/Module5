import type { Metadata } from "next";

// Ghi đè tiêu đề tab trình duyệt riêng cho trang About
export const metadata: Metadata = {
  title: "About | Next.js Navigation Toolbar",
};

/**
 * Trang Giới thiệu (About Page)
 * Trong Next.js App Router, file `app/about/page.tsx` tự động tương ứng với đường dẫn `/about`.
 * (Tương đương với `pages/about.js` trong Pages Router cũ).
 */
export default function AboutPage() {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <span className="inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
          Route: /about
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">
          Trang Giới thiệu (About)
        </h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          Đây là ứng dụng thực hành bài tập <strong>Routing &amp; Navigation Toolbar</strong>{" "}
          trong Next.js. Ứng dụng sử dụng cấu trúc App Router hiện đại kết hợp với
          component <code>&lt;Layout&gt;</code> dùng chung.
        </p>

        {/* Tóm tắt cấu trúc thư mục để người học dễ đối chiếu */}
        <div className="mt-6 rounded-xl bg-zinc-100 p-5 text-sm dark:bg-zinc-800/70">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
            Cấu trúc các file chính trong dự án:
          </h2>
          <ul className="mt-3 space-y-2 text-zinc-700 dark:text-zinc-300">
            <li>
              <code>components/Toolbar.tsx</code> — Thanh điều hướng cố định dùng{" "}
              <code>next/link</code> và <code>usePathname()</code>.
            </li>
            <li>
              <code>components/Layout.tsx</code> — Component Layout dùng chung bọc{" "}
              <code>Toolbar</code> và <code>children</code>.
            </li>
            <li>
              <code>app/layout.tsx</code> — RootLayout tự động bọc <code>&lt;Layout&gt;</code>{" "}
              cho mọi trang.
            </li>
            <li>
              <code>app/page.tsx</code> — Trang chủ (<code>/</code>).
            </li>
            <li>
              <code>app/blog/page.tsx</code> — Trang bài viết (<code>/blog</code>).
            </li>
            <li>
              <code>app/about/page.tsx</code> — Trang giới thiệu (<code>/about</code>).
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
