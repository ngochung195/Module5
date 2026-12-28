"use client";
// Directive "use client" bắt buộc phải đặt ở dòng đầu tiên khi component sử dụng React Hook
// hoặc các hook của Next.js chạy ở phía trình duyệt (client) như usePathname().

import Link from "next/link"; // Thẻ <Link> của Next.js giúp chuyển trang mượt mà (client-side navigation) mà KHÔNG tải lại toàn bộ trang
import { usePathname } from "next/navigation"; // Hook lấy đường dẫn URL hiện tại (ví dụ: "/", "/blog", "/about")

// Khai báo danh sách các mục điều hướng trên thanh Toolbar để dễ quản lý và mở rộng
const navItems = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export default function Toolbar() {
  // Lấy đường dẫn hiện tại trên thanh địa chỉ trình duyệt để biết người dùng đang ở trang nào
  const pathname = usePathname();

  return (
    // Thẻ <header> dùng sticky top-0 z-50 để thanh Toolbar luôn cố định ở trên cùng khi cuộn trang
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
        {/* Logo / Tên ứng dụng - bấm vào sẽ quay về Trang chủ ("/") */}
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          Next<span className="text-blue-600 dark:text-blue-400">Toolbar</span>
        </Link>

        {/* Thanh điều hướng chứa 3 liên kết chính: Home, Blog, About */}
        <nav aria-label="Điều hướng chính" className="flex items-center gap-2">
          {navItems.map((item) => {
            // Kiểm tra xem mục này có phải là trang đang mở hiện tại hay không
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                // Thay đổi màu nền và màu chữ nếu đang ở đúng trang đó (active state)
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
