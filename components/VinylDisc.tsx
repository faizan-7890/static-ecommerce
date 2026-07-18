export default function VinylDisc({
  labelColor = "#b8842e",
  className = "",
}: {
  labelColor?: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 300 300"
        className="w-full animate-spin-slow"
        role="presentation"
        aria-hidden="true"
      >
        <circle cx="150" cy="150" r="148" fill="#101112" />
        <circle cx="150" cy="150" r="148" fill="none" stroke="#000" strokeOpacity="0.4" />
        {[132, 118, 104, 90, 76].map((r) => (
          <circle
            key={r}
            cx="150"
            cy="150"
            r={r}
            fill="none"
            stroke="#2b2c2e"
            strokeWidth="0.7"
          />
        ))}
        <circle cx="150" cy="150" r="52" fill={labelColor} />
        <circle cx="150" cy="150" r="52" fill="none" stroke="#00000030" />
        <circle cx="150" cy="150" r="6" fill="#101112" />
      </svg>
    </div>
  );
}
