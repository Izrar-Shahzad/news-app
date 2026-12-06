"use client";

import { useState } from "react";

const FALLBACK_IMAGE = "https://picsum.photos/seed/news-fallback/800/450";

export default function NewsCard({ article }) {
  if (!article) return null;

  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  const imageSrc = imageError ? FALLBACK_IMAGE : (article.urlToImage || FALLBACK_IMAGE);

  return (
    <article className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
      {/* Article Image - 16:9 aspect ratio */}
      <div className="relative w-full aspect-video bg-gray-100 dark:bg-gray-700 overflow-hidden">
        <img
          src={imageSrc}
          alt={article.title}
          className="w-full h-full object-cover transition-opacity duration-300"
          loading="lazy"
          onLoad={() => setIsLoading(false)}
          onError={() => {
            if (!imageError) {
              setImageError(true);
            }
            setIsLoading(false);
          }}
          style={{ opacity: isLoading ? 0 : 1 }}
        />
        {/* Loading shimmer */}
        {isLoading && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700" />
        )}
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2">
          <span className="font-medium text-gray-700 dark:text-gray-300">{article.source?.name || "Unknown"}</span>
          <span>•</span>
          <time>{formatDate(article.publishedAt)}</time>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {article.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
          {article.description || "No description available."}
        </p>
        {article.url && article.url !== "#" && (
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 mt-3 text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Read more →
          </a>
        )}
      </div>
    </article>
  );
}