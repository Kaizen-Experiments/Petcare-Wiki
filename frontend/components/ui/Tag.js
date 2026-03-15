export default function Tag({ label, bg, color }) {
  return (
    <span
      className="inline-block text-[11px] px-2 py-0.5 rounded-xl font-semibold"
      style={{ backgroundColor: bg, color }}
    >
      {label}
    </span>
  );
}
