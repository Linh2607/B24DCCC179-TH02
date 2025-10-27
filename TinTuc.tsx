import React, { useEffect, useState } from "react";
import axios from "axios";

interface News {
  id: number;
  title: string;
  summary: string;
  publishedAt: string;
  url: string;
  imageUrl: string;
}

const TinTuc: React.FC = () => {
  const [news, setNews] = useState<News[]>([]);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get("https://api.spaceflightnewsapi.net/v4/articles?limit=10");
        setNews(res.data.results);
      } catch (err) {
        setError("Không lấy được dữ liệu tin tức.");
      }
    };
    fetchNews();
  }, []);

  return (
    <div>
      <h2>Tin tức</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {news.map((item) => (
          <li key={item.id} style={{ marginBottom: "20px" }}>
            <img src={item.imageUrl} alt={item.title} style={{ width: "200px" }} />
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <p>Ngày đăng: {new Date(item.publishedAt).toLocaleDateString()}</p>
            <a href={item.url} target="_blank" rel="noreferrer">
              Xem chi tiết
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TinTuc;
export {};

api.spaceflightnewsapi.net