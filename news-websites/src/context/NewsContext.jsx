import { createContext, useEffect, useState } from "react";

export const NewsContext = createContext();

export const NewsProvider = ({ children }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");

  const apiKey = "ac0f66fb0d724002b5ffbe5cd5a48e53";
  async function fetchCategoryNews(selectedCategory) {
    try {
      setLoading(true);
      const url = `https://newsapi.org/v2/top-headlines?country=us&category=${selectedCategory}&pageSize=20&apiKey=${apiKey}`;
      const response = await fetch(url);
      const data = await response.json();
      setArticles(data.articles || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategoryNews(category);
  }, [category]); // Re-fetch whenever category changes

  const searchArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <NewsContext.Provider
      value={{
        articles,
        searchArticles,
        loading,
        error,
        category,
        setCategory,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};
