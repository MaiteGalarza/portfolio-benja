/** Pista de aterrizaje en perspectiva, con luces que avanzan hacia vos. Solo CSS. */
export default function Runway({ className = "" }: { className?: string }) {
  return (
    <div className={`runway-scene relative ${className}`} aria-hidden>
      <div className="runway-plane">
        <div className="runway-edge left" />
        <div className="runway-center" />
        <div className="runway-edge right" />
      </div>
    </div>
  );
}
