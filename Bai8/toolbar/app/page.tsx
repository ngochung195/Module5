import Link from "next/link";

/**
 * Trang Chủ (Home Page)
 * Trong Next.js App Router, file `app/page.tsx` tương ứng với đường dẫn gốc `/`.
 * (Tương đương với `pages/index.js` trong Pages Router cũ).
 *
 * Nội dung return ở đây sẽ được truyền tự động vào prop `children` của `<Layout>`
 * (được khai báo trong `app/layout.tsx`), nên thanh Toolbar luôn xuất hiện phía trên.
 */
export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
          Route: /
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">
          Chào mừng đến với Trang Chủ (Home)
        </h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          Đây là nội dung của trang <strong>Home</strong>. Hãy thử nhấn vào các mục{" "}
          <strong>Blog</strong> hoặc <strong>About</strong> trên thanh Toolbar phía trên
          để thấy ứng dụng chuyển trang mượt mà mà không cần tải lại toàn bộ trình duyệt.
        </p>

        {/* Các nút điều hướng nhanh sử dụng <Link> của Next.js */}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/blog"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            Xem trang Blog →
          </Link>
          <Link
            href="/about"
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            Tìm hiểu trang About
          </Link>
        </div>
      </div>

      {/* Thẻ tóm tắt kiến thức của bài học */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="font-semibold">1. File-based Routing</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Mỗi thư mục trong <code>app/</code> kèm file <code>page.tsx</code> tự động tạo thành một đường dẫn URL.
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="font-semibold">2. Thẻ &lt;Link&gt;</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            <code>next/link</code> hỗ trợ prefetch và chuyển trang phía client (SPA) không làm reload trang.
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="font-semibold">3. Layout dùng chung</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Component <code>&lt;Layout&gt;</code> bọc <code>children</code> giúp giữ cố định thanh Toolbar trên mọi trang.
          </p>
        </div>
      </div>
    </section>
  );
}
