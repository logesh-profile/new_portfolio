export default function AnimatedText({ text, className = "", as: Tag = "span" }) {
  return (
    <Tag className={className} aria-label={text}>
      {text.split(" ").map((word, index) => (
        <span className="word-mask" aria-hidden="true" key={`${word}-${index}`}>
          <span className="word-reveal inline-block">{word}&nbsp;</span>
        </span>
      ))}
    </Tag>
  );
}
