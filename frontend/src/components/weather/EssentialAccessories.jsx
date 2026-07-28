import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

const ACCESSORY_ICONS = {
  "power bank": "🔋", charger: "🔌", cable: "🔌",
  camera: "📷", photo: "📷",
  passport: "🛂", visa: "🛂",
  aadhaar: "🪪", id: "🪪", document: "🪪", license: "🪪",
  wallet: "👛", money: "💵", currency: "💵", cash: "💵",
  umbrella: "☂️",
  sunscreen: "🧴", lotion: "🧴", moisturizer: "🧴",
  "lip balm": "💄",
  medicine: "💊", tablet: "💊", pill: "💊",
  "first aid": "🩹", bandage: "🩹",
  "water bottle": "🍶", bottle: "🍶",
  backpack: "🎒", bag: "🎒",
  map: "🗺️", offline: "🗺️",
  ticket: "🎫",
  sunglasses: "🕶️",
  torch: "🔦", flashlight: "🔦",
  sanitizer: "🧼", mask: "😷",
  insect: "🦟", repellent: "🦟",
};

function getIcon(item) {
  const lower = item.toLowerCase();
  for (const [key, icon] of Object.entries(ACCESSORY_ICONS)) {
    if (lower.includes(key)) return icon;
  }
  return "🎒";
}

export default function EssentialAccessories({ items }) {
  return (
    <Card className="animate-slide-up">
      <SectionTitle icon="🎒" title="Essential Accessories" />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {items.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 bg-sky-50 rounded-xl px-3 py-2.5 border border-sky-100"
          >
            <span className="text-xl">{getIcon(item)}</span>
            <span className="text-sm text-sky-800 font-medium">{item}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
