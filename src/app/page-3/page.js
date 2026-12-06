"use client";

import { useState, useEffect, useRef, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import NewsCard from "@/components/NewsCard";
import Loading, { NewsCardSkeleton } from "@/components/Loading";
import Error from "@/components/Error";
import { fetchNews, fetchAllNews, CATEGORIES } from "@/lib/api";

const CATEGORY_LABELS = {
  general: "General",
  technology: "Technology",
  business: "Business",
  sports: "Sports",
  health: "Health",
  science: "Science",
  entertainment: "Entertainment",
};

function Page3Content() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const category = searchParams.get("category") || "general";

  const [articles, setArticles] = useState([]);
  const [displayedArticles, setDisplayedArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const observerRef = useRef(null);
  const loadMoreRef = useRef(null);
  const BATCH_SIZE = 9;

  const loadInitialNews = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchAllNews(category);
      setArticles(data.articles);
      setDisplayedArticles(data.articles.slice(0, BATCH_SIZE));
      setHasMore(data.articles.length > BATCH_SIZE);
      setTotalResults(data.totalResults);
    } catch (err) {
      setError("Failed to load news. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [category]);

  useEffect(() => {
    loadInitialNews();
  }, [loadInitialNews]);

  const loadMore = useCallback(async () => {
    if (isLoadingMore || !hasMore) return;

    setIsLoadingMore(true);
    try {
      const nextPage = currentPage + 1;
      const data = await fetchNews(nextPage, BATCH_SIZE, category);

      if (data.articles.length > 0) {
        setDisplayedArticles(prev => [...prev, ...data.articles]);
        setCurrentPage(nextPage);
        setTotalPages(data.totalPages);
        setTotalResults(data.totalResults);
        setHasMore(nextPage < data.totalPages);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      setError("Failed to load more articles.");
    } finally {
      setIsLoadingMore(false);
    }
  }, [currentPage, category, hasMore, isLoadingMore]);

  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
          loadMore();
        }
      },
      { threshold: 0.1, rootMargin: "100px" }
    );

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [hasMore, isLoadingMore, loadMore]);

  const handleCategoryChange = (catId) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", catId);
    router.push(`/page-3?${params.toString()}`);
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Infinite Scroll</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Scroll down to automatically load more news headlines.
          </p>
        </header>

        {error && (
          <Error message={error} onRetry={loadInitialNews} />
        )}

        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <NewsCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {displayedArticles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
              {displayedArticles.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-600 dark:text-gray-400">No articles found.</p>
                </div>
              )}

              {/* Load more trigger element */}
              <div ref={loadMoreRef} className="col-span-full">
                {isLoadingMore && (
                  <Loading message="Loading more articles..." />
                )}
                {hasMore === false && displayedArticles.length > 0 && (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    <p>You've reached the end of the articles.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Fallback manual load button for accessibility */}
            {hasMore && !isLoadingMore && (
              <div className="text-center mt-8">
                <button
                  onClick={loadMore}
                  className="px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Load More Articles
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default function Page3() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-3 border-blue-600 border-t-transparent" />
      </div>
    }>
      <Page3Content />
    </Suspense>
  );
}