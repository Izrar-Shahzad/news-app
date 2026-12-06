"use client";

import { useState, useEffect, useCallback, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import NewsCard from "@/components/NewsCard";
import Loading, { NewsCardSkeleton } from "@/components/Loading";
import Error from "@/components/Error";
import { fetchNews, CATEGORIES } from "@/lib/api";

const CATEGORY_LABELS = {
  general: "General",
  technology: "Technology",
  business: "Business",
  sports: "Sports",
  health: "Health",
  science: "Science",
  entertainment: "Entertainment",
};

const MAX_PAGES = 10;
const PAGE_SIZE = 9;
const MAX_VISIBLE_PAGES = 5;

function Page2Content() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const category = searchParams.get("category") || "general";

  const [articles, setArticles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Memoized loadNews - only depends on category (via closure) and PAGE_SIZE constant
  const loadNews = useCallback(async (page) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchNews(page, PAGE_SIZE, category);

      // Hard-cap totalPages: Math.min(Math.max(1, Math.ceil((Number(totalResults) || 9) / 9)), 10)
      const totalRes = Number(data.totalResults) || PAGE_SIZE;
      const clampedTotalPages = Math.min(Math.max(1, Math.ceil(totalRes / PAGE_SIZE)), MAX_PAGES);

      setArticles(data.articles);
      setTotalPages(clampedTotalPages);
      setTotalResults(Math.min(totalRes, MAX_PAGES * PAGE_SIZE));
      setCurrentPage(page);
    } catch (err) {
      setError("Failed to load news. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [category]);

  // Only refetch when category changes
  useEffect(() => {
    loadNews(1);
  }, [loadNews]);

  const handleCategoryChange = useCallback((catId) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", catId);
    params.set("page", "1");
    router.push(`/page-2?${params.toString()}`);
  }, [searchParams, router]);

  // Memoized page numbers - max 5 visible, fixed tiny array
  const pageNumbers = useMemo(() => {
    const total = totalPages;
    if (total <= MAX_VISIBLE_PAGES) {
      // Small fixed array: [1, 2, 3, ... total]
      const arr = new Array(total);
      for (let i = 0; i < total; i++) arr[i] = i + 1;
      return arr;
    }

    const pages = [];
    const half = Math.floor(MAX_VISIBLE_PAGES / 2); // 2

    if (currentPage <= half + 1) {
      // Near start: [1, 2, 3, 4, "..."]
      for (let i = 1; i <= MAX_VISIBLE_PAGES - 1; i++) {
        pages.push(i);
      }
      pages.push("...");
    } else if (currentPage >= total - half) {
      // Near end: ["...", total-3, total-2, total-1, total]
      pages.push("...");
      for (let i = total - (MAX_VISIBLE_PAGES - 2); i <= total; i++) {
        pages.push(i);
      }
    } else {
      // Middle: ["...", current-1, current, current+1, "..."]
      pages.push("...");
      for (let i = currentPage - 1; i <= currentPage + 1; i++) {
        pages.push(i);
      }
      pages.push("...");
    }

    return pages;
  }, [currentPage, totalPages]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        {/* Category Filter Bar */}
        <div className="mb-6 flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Category:</span>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                  category === cat.id
                    ? `bg-${cat.color}-500 text-white`
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {CATEGORY_LABELS[cat.id]}
              </button>
            ))}
          </div>
        </div>

        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Numbered Pagination</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Navigate through news headlines using numbered page links.
          </p>
        </header>

        {error && (
          <Error message={error} onRetry={() => loadNews(currentPage)} />
        )}

        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <NewsCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
              {articles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
              {articles.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-600 dark:text-gray-400">No articles found.</p>
                </div>
              )}
            </div>

            <nav className="flex items-center justify-center gap-1" aria-label="Pagination">
              <button
                onClick={() => loadNews(currentPage - 1)}
                disabled={currentPage === 1 || isLoading}
                className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Previous page"
              >
                ←
              </button>

              {pageNumbers.map((pageNum, index) => {
                if (pageNum === "...") {
                  return (
                    <span key={`ellipsis-${index}`} className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">
                      …
                    </span>
                  );
                }
                return (
                  <button
                    key={`page-${pageNum}`}
                    onClick={() => loadNews(pageNum)}
                    disabled={isLoading}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      pageNum === currentPage
                        ? "bg-blue-600 text-white"
                        : "text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                    }`}
                    aria-label={`Page ${pageNum}`}
                    aria-current={pageNum === currentPage ? "page" : undefined}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() => loadNews(currentPage + 1)}
                disabled={currentPage === totalPages || isLoading}
                className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Next page"
              >
                →
              </button>
            </nav>

            {totalResults > 0 && (
              <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
                Showing {((currentPage - 1) * PAGE_SIZE) + 1}–{Math.min(currentPage * PAGE_SIZE, totalResults)} of {totalResults.toLocaleString()} results
              </p>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default function Page2() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-3 border-blue-600 border-t-transparent" />
      </div>
    }>
      <Page2Content />
    </Suspense>
  );
}