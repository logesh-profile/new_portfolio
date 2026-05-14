export function AIVisual() {
  return (
    <div className="project-visual ai-visual">
      <div className="neural-grid">
        {Array.from({ length: 24 }).map((_, index) => (
          <span style={{ "--i": index }} key={index} />
        ))}
      </div>
      <div className="gesture-frame">
        <div className="gesture-palm" />
        <div className="gesture-line line-a" />
        <div className="gesture-line line-b" />
        <div className="gesture-caption">CNN / TensorFlow / Speech</div>
      </div>
    </div>
  );
}

export function RadarVisual() {
  return (
    <div className="project-visual radar-visual">
      <div className="radar-disc">
        <span className="sweep" />
        <span className="blip blip-a" />
        <span className="blip blip-b" />
        <span className="blip blip-c" />
      </div>
      <div className="path-line">
        {Array.from({ length: 8 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
    </div>
  );
}
