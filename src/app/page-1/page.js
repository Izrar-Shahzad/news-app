"use client";

import { useState, useEffect, Suspense } from "react";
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

function Page1Content() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const category = searchParams.get("category") || "general";

  const [articles, setArticles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const pageSize = 9;

  const loadNews = async (page) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchNews(page, pageSize, category);
      setArticles(data.articles);
      setTotalPages(data.totalPages);
      setCurrentPage(page);
    } catch (err) {
      setError("Failed to load news. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadNews(1);
  }, [category]);

  const goToPrevious = () => {
    if (currentPage > 1) {
      loadNews(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      loadNews(currentPage + 1);
    }
  };

  const handleCategoryChange = (catId) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", catId);
    params.set("page", "1");
    router.push(`/page-1?${params.toString()}`);
  };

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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Previous / Next Navigation</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Navigate through news headlines using previous and next buttons.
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

            <nav className="flex items-center justify-between" aria-label="Pagination">
              <button
                onClick={goToPrevious}
                disabled={currentPage === 1 || isLoading}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Previous page"
              >
                ← Previous
              </button>

              <span className="text-sm text-gray-600 dark:text-gray-400">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={goToNext}
                disabled={currentPage === totalPages || isLoading}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Next page"
              >
                Next →
              </button>
            </nav>
          </>
        )}
      </main>
    </div>
  );
}

export default function Page1() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-3 border-blue-600 border-t-transparent" />
      </div>
    }>
      <Page1Content />
    </Suspense>
  );
}