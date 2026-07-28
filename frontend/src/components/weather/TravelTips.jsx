import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

export default function TravelTips({ tips }) {
  return (
    <Card className="animate-slide-up">
      <SectionTitle icon="✈️" title="Travel Tips" />
      <ul className="space-y-2">
        {tips.map((tip) => (
          <li key={tip} className="flex items-start gap-2 text-sm text-slate-700">
            <span className="text-sky-400 mt-0.5">→</span>
            {tip}
          </li>
        ))}
      </ul>
    </Card>
  );
}
