function Marquee({ items }) {
  const track = [...items, ...items];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {track.map((item, i) => (
          <span key={`${item}-${i}`} className="marquee-item">{item}</span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
