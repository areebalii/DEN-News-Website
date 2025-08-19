import { useContext } from "react";
import { NewsContext } from "../context/NewsContext";
import { Link } from "react-router-dom";

const Home = () => {
  const { searchArticles, loading, error } = useContext(NewsContext);

  if (loading) return <p className="p-5">Loading news...</p>;
  if (error) return <p className="p-5 text-red-600">Error: {error}</p>;

  const getImg = (a) => a?.image || a?.urlToImage || "https://picsum.photos/640/360?blur=3";

  return (
    <div className="p-6">
      <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-6">
        Latest Headlines
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {searchArticles.map((article, i) => (
          <article
            key={i}
            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg"
          >
            {/* Image */}
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={getImg(article)}
                alt={article?.title || "news image"}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              {article?.source?.name && (
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-gray-800 shadow">
                  {article.source.name}
                </span>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-4">
              <h2 className="mb-2 line-clamp-2 text-lg font-semibold text-gray-900">
                {article.title}
              </h2>

              <p className="mb-4 text-sm text-gray-500">
                {article?.author ? `${article.author} • ` : ""}
                {article?.publishedAt ? new Date(article.publishedAt).toDateString() : ""}
              </p>

              {/* Button always at bottom */}
              <div className="mt-auto flex items-center justify-between">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 underline-offset-2 hover:underline"
                >
                  Source
                </a>

                <Link
                  to={`/details/${i}`}
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  Read More
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </article>

        ))}
      </div>
    </div>
  );
};

export default Home;
