// src/pages/ArticleDetail.jsx
import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { NewsContext } from "../context/NewsContext";

const DetailsPage = () => {
  const { id } = useParams();
  const { searchArticles, loading } = useContext(NewsContext); // ✅ use searchArticles

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <p className="text-gray-500">Loading article...</p>
      </div>
    );
  }

  const article = searchArticles[Number(id)]; // ✅ read from searchArticles

  if (!article) {
    return (
      <div className="flex h-[70vh] items-center justify-center text-gray-500">
        <p>Article not found</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <h1 className="mb-4 text-3xl font-bold leading-snug text-gray-900">
          {article.title}
        </h1>

        <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-gray-500">
          {article.author && (
            <span className="rounded-full bg-gray-100 px-3 py-1 font-medium">
              {article.author}
            </span>
          )}
          {article.source?.name && (
            <span className="rounded-full bg-blue-50 px-3 py-1 font-medium text-blue-700">
              {article.source.name}
            </span>
          )}
          {article.publishedAt && (
            <span>{new Date(article.publishedAt).toDateString()}</span>
          )}
        </div>

        {article.urlToImage && (
          <div className="mb-6 overflow-hidden rounded-xl">
            <img
              src={article.urlToImage}
              alt={article.title}
              className="w-full max-h-[450px] object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        )}

        <div className="prose prose-lg max-w-none text-gray-700">
          <p>{article.content || article.description}</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            View Original Source
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 transition hover:text-gray-800"
          >
            ← Back to Headlines
          </Link>
        </div>
      </article>
    </div>
  );
};

export default DetailsPage;
