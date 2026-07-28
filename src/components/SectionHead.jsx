function SectionHead({ label, title, align = 'left' }) {
  return (
    <div className={`section-head section-head--${align}`}>
      <span className="section-tag">{label}</span>
      <h2 className="section-title">{title}</h2>
      <span className="section-line" />
    </div>
  );
}

export default SectionHead;
