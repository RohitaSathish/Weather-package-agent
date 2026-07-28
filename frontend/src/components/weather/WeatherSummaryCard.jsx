import Card from "../ui/Card";

const metrics = [
  { icon: "🌡️", label: "Temperature",      key: "temperature_range"  },
  { icon: "🌤️", label: "Condition",         key: "weather_condition"  },
  { icon: "💧", label: "Humidity",          key: "humidity"           },
  { icon: "🌧️", label: "Rain Probability",  key: "rain_probability"   },
  { icon: "☀️", label: "UV Index",          key: "uv_index"           },
  { icon: "🌬️", label: "Air Quality",       key: "air_quality"        },
];

export default function WeatherSummaryCard({ weather }) {
  return (
    <Card className="animate-slide-up">
      <div className="flex items-start gap-3 mb-4">
        <span className="text-3xl">📍</span>
        <div>
          <h1 className="text-2xl font-bold text-sky-900">{weather.destination}</h1>
          <p className="text-slate-500 text-sm mt-1">{weather.weather_summary}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
        {metrics.map(({ icon, label, key }) => (
          <div key={key} className="bg-sky-50 rounded-xl p-3 flex flex-col gap-1">
            <span className="text-xl">{icon}</span>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">{label}</span>
            <span className="text-sm font-semibold text-sky-800">{weather[key]}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
