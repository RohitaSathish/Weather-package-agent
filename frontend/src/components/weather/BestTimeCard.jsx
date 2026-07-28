import Card from "../ui/Card";

export default function BestTimeCard({ time }) {
  return (
    <Card className="animate-slide-up bg-gradient-to-r from-sky-500 to-blue-600 border-0 text-white">
      <div className="flex items-center gap-3">
        <span className="text-3xl">🕒</span>
        <div>
          <p className="text-sky-100 text-xs font-medium uppercase tracking-widest mb-1">
            Best Time for Outdoor Activities
          </p>
          <p className="text-lg font-semibold">{time}</p>
        </div>
      </div>
    </Card>
  );
}
