export default function NoiseOverlay() {
  return (
    <>
      <div className="noise pointer-events-none fixed inset-0 z-[60]" />
      <div className="scanline pointer-events-none fixed inset-0 z-[61]" />
    </>
  );
}
