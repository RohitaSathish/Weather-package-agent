import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

export default function HealthTips({ tips }) {
  return (
    <Card className="animate-slide-up bg-emerald-50 border-emerald-100">
      <SectionTitle icon="❤️" title="Health Tips" />
      <ul className="space-y-2">
        {tips.map((tip) => (
          <li key={tip} className="flex items-start gap-2 text-sm text-emerald-800">
            <span className="mt-0.5 text-emerald-500">✦</span>
            {tip}
          </li>
        ))}
      </ul>
    </Card>
  );
}
