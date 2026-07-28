import { useState } from "react";
import Card from "../ui/Card";

export default function DestinationImage({ imageUrl, destination }) {
  const [error, setError] = useState(false);

  if (error || !imageUrl) return null;

  return (
    <Card className="p-0 overflow-hidden animate-slide-up">
      <img
        src={imageUrl}
        alt={`${destination} scenery`}
        className="w-full h-64 sm:h-80 object-cover"
        onError={() => setError(true)}
      />
      <p className="text-xs text-slate-400 text-center py-2">{destination}</p>
    </Card>
  );
}
