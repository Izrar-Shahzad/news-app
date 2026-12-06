"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import { CATEGORIES } from "@/lib/api";

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("category") || "general";
  const [selectedCategory, setSelectedCategory] = useState(currentCategory);

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", categoryId);
    router.push(`/?${params.toString()}`);
  };

  const getCategoryCover = (catId) => {
    const cat = CATEGORIES.find(c => c.id === catId);
    return cat?.coverImage || "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&h=450&fit=crop";
  };

  const getCategoryColor = (catId) => {
    const cat = CATEGORIES.find(c => c.id === catId);
    return cat?.color || "gray";
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <header className="text-center mb-10 sm:mb-14">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-4">
            News App
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Explore curated headlines across categories with three distinct pagination experiences.
          </p>
        </header>

        {/* Category Selector - Editorial Grid */}
        <section className="mb-12 sm:mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white">
              Browse by Category
            </h2>
            <span className="text-sm text-gray-500 dark:text-gray-400 hidden sm:inline">
              {CATEGORIES.length} categories
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`relative group overflow-hidden rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  selectedCategory === category.id
                    ? `border-${category.color}-500 ring-${category.color}-500`
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 ring-gray-400"
                }`}
                style={{ minWidth: 0 }}
              >
                {/* Cover Image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={category.coverImage}
                    alt={`${category.label} news`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = "https://picsum.photos/seed/category-fallback/800/450";
                    }}
                  />
                  {/* Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10" />
                  {/* Selected Indicator Overlay */}
                  {selectedCategory === category.id && (
                    <div className="absolute inset-0 bg-black/40 z-20" />
                  )}
                </div>

                {/* Content */}
                <div className="relative z-30 p-5 sm:p-6 flex flex-col h-full min-h-[160px]">
                  <div className="flex-1 flex flex-col justify-end min-w-0">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">
                      {category.label.toUpperCase()}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white truncate">
                      {category.label}
                    </h3>
                  </div>

                  {/* Selected Checkmark */}
                  {selectedCategory === category.id && (
                    <div className="absolute bottom-4 right-4 z-40">
                      <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Navigation Cards - Pagination Styles */}
        <section className="mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Choose a Reading Experience
          </h2>
          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            <Link
              href={`/page-1?category=${selectedCategory}`}
              className="group relative overflow-hidden rounded-2xl border-2 border-blue-500 bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-blue-900/30 dark:via-gray-900 dark:to-blue-900/30 p-6 sm:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent group-hover:from-blue-500/20 transition-opacity duration-300" />
              <div className="relative flex flex-col items-center text-center h-full">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-blue-500/20 transition-colors">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-blue-700 dark:text-blue-300 mb-2">Previous / Next</h3>
                <p className="text-sm sm:text-base text-blue-600 dark:text-blue-400 leading-relaxed">
                  Simple, focused navigation with previous and next buttons
                </p>
              </div>
            </Link>

            <Link
              href={`/page-2?category=${selectedCategory}`}
              className="group relative overflow-hidden rounded-2xl border-2 border-green-500 bg-gradient-to-br from-green-50 via-white to-green-50 dark:from-green-900/30 dark:via-gray-900 dark:to-green-900/30 p-6 sm:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-green-500/10 to-transparent group-hover:from-green-500/20 transition-opacity duration-300" />
              <div className="relative flex flex-col items-center text-center h-full">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-green-500/10 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-green-500/20 transition-colors">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-green-700 dark:text-green-300 mb-2">Numbered Pages</h3>
                <p className="text-sm sm:text-base text-green-600 dark:text-green-400 leading-relaxed">
                  Traditional pagination with direct page number access
                </p>
              </div>
            </Link>

            <Link
              href={`/page-3?category=${selectedCategory}`}
              className="group relative overflow-hidden rounded-2xl border-2 border-purple-500 bg-gradient-to-br from-purple-50 via-white to-purple-50 dark:from-purple-900/30 dark:via-gray-900 dark:to-purple-900/30 p-6 sm:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-transparent group-hover:from-purple-500/20 transition-opacity duration-300" />
              <div className="relative flex flex-col items-center text-center h-full">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-purple-500/20 transition-colors">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-purple-700 dark:text-purple-300 mb-2">Infinite Scroll</h3>
                <p className="text-sm sm:text-base text-purple-600 dark:text-purple-400 leading-relaxed">
                  Seamless auto-loading as you scroll down the page
                </p>
              </div>
            </Link>
          </div>
        </section>

        {/* Current Category Badge */}
        <div className="text-center pt-6 border-t border-gray-200 dark:border-gray-700">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-700 dark:text-gray-300">
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Currently viewing: <strong className="capitalize text-gray-900 dark:text-white">{selectedCategory}</strong>
          </span>
        </div>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent" />
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}