export default function NewsDisplay({ title, author, desc, image_url, link }) {
  return (
    <div className="news-display">
      <img src={image_url} height={75} width={75} />
      <h4>
        <a href={link}>{title}</a>
      </h4>
      <p>{author}</p>
      <p>{desc}</p>
    </div>
  );
}
