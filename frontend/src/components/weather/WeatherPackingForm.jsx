import { useState } from "react";

const TRAVELER_TYPES = ["Solo", "Couple", "Family", "Business"];
const TRIP_TYPES     = ["Adventure", "Beach", "Business", "Honeymoon", "Pilgrimage", "Leisure"];
const GENDERS        = ["Male", "Female", "Other"];
const AGE_GROUPS     = ["Child", "Teen", "Adult", "Senior"];

const INITIAL = {
  destination:       "",
  travel_start_date: "",
  travel_end_date:   "",
  traveler_type:     "",
  trip_type:         "",
  gender:            "",
  age_group:         "",
};

function SelectField({ label, name, value, onChange, options, required }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
      >
        <option value="">Select {label}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function InputField({ label, name, type = "text", value, onChange, placeholder, required }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
      />
    </div>
  );
}

export default function WeatherPackingForm({ onSubmit, loading }) {
  const [form, setForm] = useState(INITIAL);
  const [validationError, setValidationError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setValidationError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const empty = Object.entries(form).find(([, v]) => !v.trim());
    if (empty) {
      setValidationError("Please fill in all fields before generating.");
      return;
    }
    if (form.travel_end_date < form.travel_start_date) {
      setValidationError("End date cannot be before start date.");
      return;
    }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-sky-100 p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3 pb-2 border-b border-sky-50">
        <span className="text-3xl">🌤️</span>
        <div>
          <h1 className="text-xl font-bold text-sky-900">Weather &amp; Packing Assistant</h1>
          <p className="text-xs text-slate-400 mt-0.5">AI-powered weather forecast &amp; personalised packing list</p>
        </div>
      </div>

      {/* Destination */}
      <InputField
        label="Destination"
        name="destination"
        value={form.destination}
        onChange={handleChange}
        placeholder="e.g. Manali, Goa, Paris…"
        required
      />

      {/* Dates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputField label="Travel Start Date" name="travel_start_date" type="date" value={form.travel_start_date} onChange={handleChange} required />
        <InputField label="Travel End Date"   name="travel_end_date"   type="date" value={form.travel_end_date}   onChange={handleChange} required />
      </div>

      {/* Dropdowns row 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SelectField label="Traveler Type" name="traveler_type" value={form.traveler_type} onChange={handleChange} options={TRAVELER_TYPES} required />
        <SelectField label="Trip Type"     name="trip_type"     value={form.trip_type}     onChange={handleChange} options={TRIP_TYPES}     required />
      </div>

      {/* Dropdowns row 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SelectField label="Gender"    name="gender"    value={form.gender}    onChange={handleChange} options={GENDERS}    required />
        <SelectField label="Age Group" name="age_group" value={form.age_group} onChange={handleChange} options={AGE_GROUPS} required />
      </div>

      {/* Validation error */}
      {validationError && (
        <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2">{validationError}</p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 disabled:bg-sky-300 text-white font-semibold rounded-xl py-3 text-sm transition-colors"
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Generating…
          </>
        ) : (
          <>🌤️ Generate Weather &amp; Packing Report</>
        )}
      </button>
    </form>
  );
}
