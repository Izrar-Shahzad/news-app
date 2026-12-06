"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export default function Navbar() {
  let pathname = "/";
  let searchParams = new URLSearchParams();
  try {
    pathname = usePathname();
    searchParams = useSearchParams();
  } catch {
    // usePathname not available during static generation
  }

  const currentCategory = searchParams.get("category") || "general";

  const navLinks = [
    { href: "/page-1", label: "Prev/Next" },
    { href: "/page-2", label: "Numbered" },
    { href: "/page-3", label: "Infinite" },
  ];

  const CATEGORY_LABELS = {
    general: "General",
    technology: "Technology",
    business: "Business",
    sports: "Sports",
    health: "Health",
    science: "Science",
    entertainment: "Entertainment",
  };

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white">
              News App
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {/* Category display */}
            <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 rounded-full text-gray-700 dark:text-gray-300">
              📍 {CATEGORY_LABELS[currentCategory] || "General"}
            </span>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={`${link.href}?category=${currentCategory}`}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                    : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/"
              className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
            >
              Categories
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}