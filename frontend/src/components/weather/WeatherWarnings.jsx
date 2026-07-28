import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

const WARNING_ICONS = {
  rain: "🌧️", rainfall: "🌧️",
  snow: "❄️", snowfall: "❄️",
  wind: "💨", storm: "⛈️", thunder: "⛈️",
  heat: "🌡️", heatwave: "🌡️",
  fog: "🌫️",
  uv: "☀️",
  flood: "🌊",
};

function getWarningIcon(warning) {
  const lower = warning.toLowerCase();
  for (const [key, icon] of Object.entries(WARNING_ICONS)) {
    if (lower.includes(key)) return icon;
  }
  return "⚠️";
}

function severity(warning) {
  const lower = warning.toLowerCase();
  if (lower.includes("heavy") || lower.includes("extreme") || lower.includes("heatwave") || lower.includes("thunder"))
    return "high";
  return "medium";
}

export default function WeatherWarnings({ warnings }) {
  if (!warnings?.length) return null;

  return (
    <Card className="animate-slide-up border-red-100 bg-red-50">
      <SectionTitle icon="⚠️" title="Warnings" />
      <div className="space-y-2">
        {warnings.map((w) => {
          const isHigh = severity(w) === "high";
          return (
            <div
              key={w}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                isHigh
                  ? "bg-red-100 text-red-800 border border-red-200"
                  : "bg-amber-50 text-amber-800 border border-amber-200"
              }`}
            >
              <span className="text-lg">{getWarningIcon(w)}</span>
              {w}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
