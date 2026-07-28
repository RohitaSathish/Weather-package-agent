import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

const CLOTHING_ICONS = {
  jacket: "🧥", coat: "🧥", winter: "🧥",
  gloves: "🧤", glove: "🧤",
  hat: "👒", cap: "🧢",
  shoes: "👟", boots: "🥾", footwear: "👟", waterproof: "🥾",
  socks: "🧦",
  scarf: "🧣", muffler: "🧣",
  sweater: "🧶", woollen: "🧶", thermal: "🧥",
  swimwear: "🩱", swim: "🩱",
  raincoat: "🌂", rain: "🌂",
  sunglasses: "🕶️",
  dress: "👗", skirt: "👗",
  shirt: "👕", tshirt: "👕", cotton: "👕",
  jeans: "👖", pants: "👖", trousers: "👖",
  flip: "🩴", sandals: "🩴",
};

function getIcon(item) {
  const lower = item.toLowerCase();
  for (const [key, icon] of Object.entries(CLOTHING_ICONS)) {
    if (lower.includes(key)) return icon;
  }
  return "👔";
}

export default function ClothingRecommendations({ items }) {
  return (
    <Card className="animate-slide-up">
      <SectionTitle icon="👕" title="Clothing Recommendations" />
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="flex items-center gap-1.5 bg-sky-50 text-sky-800 text-sm font-medium px-3 py-1.5 rounded-full border border-sky-100"
          >
            <span>{getIcon(item)}</span>
            {item}
          </span>
        ))}
      </div>
    </Card>
  );
}
