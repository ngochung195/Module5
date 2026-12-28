import type { Metadata } from "next";

// Ghi đè tiêu đề tab trình duyệt riêng cho trang Blog
export const metadata: Metadata = {
  title: "Blog | Next.js Navigation Toolbar",
};

// Dữ liệu bài viết mẫu để hiển thị trên trang Blog
const posts = [
  {
    id: 1,
    title: "Tìm hiểu File-system Routing trong Next.js",
    date: "28/12/2026",
    summary:
      "Cách Next.js ánh xạ cấu trúc thư mục thành các đường dẫn URL mà không cần cấu hình router thủ công.",
  },
  {
    id: 2,
    title: "Tại sao nên dùng <Link> thay vì thẻ <a> truyền thống?",
    date: "27/12/2026",
    summary:
      "Thẻ <Link> từ next/link cho phép chuyển trang phía client, tự động prefetch dữ liệu và không tải lại toàn bộ trang.",
  },
  {
    id: 3,
    title: "Tái sử dụng giao diện với Layout Component",
    date: "26/12/2026",
    summary:
      "Thiết kế thành phần Layout nhận props children giúp giữ thanh điều hướng cố định và tái sử dụng mã nguồn hiệu quả.",
  },
];

/**
 * Trang Bài viết (Blog Page)
 * Trong Next.js App Router, file `app/blog/page.tsx` tự động tương ứng với đường dẫn `/blog`.
 * (Tương đương với `pages/blog.js` trong Pages Router cũ).
 */
export default function BlogPage() {
  return (
    <section className="space-y-6">
      <div>
        <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
          Route: /blog
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">
          Trang Bài viết (Blog)
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Danh sách các bài viết mẫu hiển thị bên dưới thanh Toolbar cố định.
        </p>
      </div>

      {/* Render danh sách bài viết bằng hàm map() */}
      <div className="space-y-4">
        {posts.map((post) => (
          <article
            key={post.id}
            className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold">{post.title}</h2>
              <time className="shrink-0 text-xs text-zinc-500 dark:text-zinc-400">
                {post.date}
              </time>
            </div>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {post.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
