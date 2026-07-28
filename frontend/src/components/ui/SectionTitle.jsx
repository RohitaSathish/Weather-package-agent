export default function SectionTitle({ icon, title }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="text-2xl">{icon}</span>
      <h2 className="text-lg font-semibold text-sky-900">{title}</h2>
    </div>
  );
}
