export function GridOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 grid grid-cols-4"
    >
      {[1, 2, 3].map((line) => (
        <div
          key={line}
          className="border-r border-border"
          style={{ gridColumn: line }}
        />
      ))}
    </div>
  );
}
