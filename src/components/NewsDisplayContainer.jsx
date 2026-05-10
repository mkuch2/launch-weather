import NewsDisplay from "./NewsDisplay";

export default function NewsDisplayContainer({ newsArticles }) {
  return (
    <div className="news-display-container">
      {newsArticles.map((a) => (
        <NewsDisplay
          key={a.link}
          title={a.title}
          author={a.author}
          desc={a.desc}
          image_url={a.image_url}
          link={a.link}
        />
      ))}
    </div>
  );
}
