const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

/**
 * POST /weather-packing
 * @param {Object} payload - WeatherPackingRequest fields
 * @returns {Promise<Object>} WeatherPackingResponse
 */
export async function fetchWeatherPacking(payload) {
  const res = await fetch(`${BASE_URL}/weather-packing`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `Request failed with status ${res.status}`);
  }

  return res.json();
}
