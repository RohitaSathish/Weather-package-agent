import { useState } from "react";
import { fetchWeatherPacking } from "../services/weatherPackingService";

import WeatherPackingForm       from "../components/weather/WeatherPackingForm";
import WeatherSummaryCard       from "../components/weather/WeatherSummaryCard";
import DestinationImage         from "../components/weather/DestinationImage";
import PackingChecklist         from "../components/weather/PackingChecklist";
import ClothingRecommendations  from "../components/weather/ClothingRecommendations";
import EssentialAccessories     from "../components/weather/EssentialAccessories";
import HealthTips               from "../components/weather/HealthTips";
import TravelTips               from "../components/weather/TravelTips";
import WeatherWarnings          from "../components/weather/WeatherWarnings";
import BestTimeCard             from "../components/weather/BestTimeCard";
import SkeletonLoader           from "../components/ui/SkeletonLoader";
import ErrorBanner              from "../components/ui/ErrorBanner";

export default function WeatherPackingPage() {
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);
  const [result,   setResult]   = useState(null);
  const [success,  setSuccess]  = useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setSuccess(false);

    try {
      const data = await fetchWeatherPacking(formData);
      setResult(data.weather);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50 py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-5">

        {/* Form */}
        <WeatherPackingForm onSubmit={handleSubmit} loading={loading} />

        {/* Success toast */}
        {success && (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-2xl px-4 py-3 text-sm font-medium animate-fade-in">
            <span>✅</span> Weather &amp; packing report generated successfully!
          </div>
        )}

        {/* Error */}
        {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

        {/* Skeleton */}
        {loading && <SkeletonLoader />}

        {/* Results */}
        {result && !loading && (
          <div className="space-y-5">
            <WeatherSummaryCard      weather={result} />
            <DestinationImage        imageUrl={result.image_url}              destination={result.destination} />
            <PackingChecklist        items={result.packing_list} />
            <ClothingRecommendations items={result.clothing_recommendations} />
            <EssentialAccessories    items={result.essential_accessories} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <HealthTips  tips={result.health_tips}  />
              <TravelTips  tips={result.travel_tips}  />
            </div>

            {result.warnings?.length > 0 && (
              <WeatherWarnings warnings={result.warnings} />
            )}

            <BestTimeCard time={result.best_time_for_outdoor_activities} />
          </div>
        )}

        {/* Empty state */}
        {!loading && !result && !error && (
          <div className="text-center py-16 text-slate-400 animate-fade-in">
            <div className="text-6xl mb-4">🌍</div>
            <p className="text-sm">Fill in the form above and generate your personalised weather &amp; packing report.</p>
          </div>
        )}

      </div>
    </div>
  );
}
