"use client";

import { useState } from "react";

type PlanResponse = {
  _id: string;
  destination: string;
  days: string;
  startDate: string;
  endDate: string;
  budget: string;
  interests: string;
  summary: string;
  itinerary: string[];
  budgetBreakdown: {
    stay: string;
    food: string;
    transport: string;
    activities: string;
  };
  tip: string;
  weather: string;
};

type SavedTrip = PlanResponse & {
  createdAt: string;
};

const API_URL = "https://planmate-1-gs2k.onrender.com";

export default function Home() {
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budget, setBudget] = useState("");
  const [interests, setInterests] = useState("");

  const [plan, setPlan] = useState<PlanResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);

  // NEW: Save Trip states
  const [saving, setSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [historyError, setHistoryError] = useState("");

  // ---------------- FETCH TRIPS ----------------
  async function fetchTrips() {
    try {
      setHistoryLoading(true);
      setHistoryError("");

      const res = await fetch(`${API_URL}/trips`, {
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Could not fetch trips");
      }

      setSavedTrips(data);
    } catch (error) {
      console.error("Error fetching trips:", error);
      setHistoryError("Could not load your trip history.");
    } finally {
      setHistoryLoading(false);
    }
  }

  // ---------------- VIEW TRIP ----------------
  function viewTrip(trip: SavedTrip) {
    setPlan(trip);
    setIsSaved(true);
    setShowHistory(false);
  }

  // ---------------- SAVE TRIP ----------------
  async function saveTrip() {
    if (!plan || saving || isSaved) return;

    try {
      setSaving(true);

      const res = await fetch(`${API_URL}/trips`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(plan),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Could not save trip");
      }

      setIsSaved(true);
      setPlan(data);

    } catch (error) {
      console.error("Error saving trip:", error);
      alert("Could not save your trip. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  // ---------------- DELETE TRIP ----------------
  async function deleteTrip(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this trip?"
    );

    if (!confirmed) return;

    try {
      const res = await fetch(`${API_URL}/trips/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Could not delete trip");
      }

      setSavedTrips((prev) =>
        prev.filter((trip) => trip._id !== id)
      );

      if (plan?._id === id) {
        setPlan(null);
        setIsSaved(false);
      }

    } catch (error) {
      console.error("Error deleting trip:", error);
      alert("Could not delete this trip.");
    }
  }

  // ---------------- GENERATE PLAN ----------------
  async function generatePlan() {
    if (!destination || !startDate || !endDate || !budget || !interests) {
      alert("Please fill all fields");
      return;
    }

    if (endDate < startDate) {
      alert("End date must be on or after start date.");
      return;
    }

    if (!Number.isFinite(Number(budget)) || Number(budget) <= 0) {
      alert("Please enter a valid budget.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/generate-plan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          destination,
          startDate,
          endDate,
          budget,
          interests,
        }),
      });

      const data = await res.json();

      console.log("Backend response:", data);

      if (!res.ok || data.error) {
        alert(data.error || "Failed to generate plan.");
        return;
      }

      if (!Array.isArray(data.itinerary)) {
        data.itinerary = [];
      }

      setPlan(data);
      setIsSaved(false);
      setShowHistory(false);

    } catch (error) {
      console.error("Error generating plan:", error);
      alert("Something went wrong while generating the plan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-indigo-100 px-4 py-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-start">

        {/* LEFT PANEL */}
        <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-8 border border-white">

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            PlanMate AI ✈️
          </h1>

          <p className="text-gray-600 mb-8">
            Enter your travel details to get a personalized itinerary,
            budget breakdown, and travel tips.
          </p>

          <button
            onClick={async () => {
              setShowHistory(true);
              await fetchTrips();
            }}
            className="mb-6 w-full border-2 border-indigo-600 text-indigo-600 py-3 rounded-2xl font-semibold hover:bg-indigo-50 transition"
          >
            My Trips 📚
          </button>

          <div className="space-y-4">

            <input
              placeholder="Destination (e.g. Goa)"
              className="border p-4 w-full rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                type="date"
                className="border p-4 rounded-2xl min-w-0 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />

              <input
                type="date"
                className="border p-4 rounded-2xl min-w-0 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>

            <input
              placeholder="Budget in INR (e.g. 20000)"
              type="number"
              min="1"
              className="border p-4 w-full rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />

            <input
              placeholder="Interests (e.g. beaches, food)"
              className="border p-4 w-full rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
            />

            <button
              onClick={generatePlan}
              disabled={loading || saving}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white py-4 rounded-2xl font-semibold transition"
            >
              {loading ? "Generating your trip..." : "Generate Travel Plan"}
            </button>

          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-6">

          {showHistory ? (

            <div className="bg-white/80 shadow-2xl rounded-3xl p-6 border border-white">

              <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold text-gray-900">
                  My Trips 📚
                </h2>

                <button
                  onClick={() => setShowHistory(false)}
                  className="text-indigo-600 font-semibold hover:underline"
                >
                  Back to Planner
                </button>

              </div>

              {historyLoading ? (

                <p className="text-gray-600">
                  Loading your trips...
                </p>

              ) : historyError ? (

                <p className="text-red-600">
                  {historyError}
                </p>

              ) : savedTrips.length === 0 ? (

                <p className="text-gray-600">
                  No saved trips yet. Generate a plan and save it!
                </p>

              ) : (

                <div className="space-y-4">

                  {savedTrips.map((trip) => (

                    <div
                      key={trip._id}
                      className="p-5 rounded-2xl bg-indigo-50 border border-indigo-100"
                    >

                      <h3 className="text-xl font-bold text-gray-900">
                        {trip.destination}
                      </h3>

                      <p className="text-gray-600 mt-2">
                        {trip.startDate} to {trip.endDate}
                      </p>

                      <p className="text-gray-600">
                        Budget: ₹{trip.budget}
                      </p>

                      <div className="flex gap-3 mt-4">

                        <button
                          onClick={() => viewTrip(trip)}
                          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl font-semibold"
                        >
                          View Trip
                        </button>

                        <button
                          onClick={() => deleteTrip(trip._id)}
                          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl font-semibold"
                        >
                          Delete
                        </button>

                      </div>
                    </div>

                  ))}

                </div>

              )}

            </div>

          ) : !plan ? (

            <div className="bg-white/80 shadow-2xl rounded-3xl p-8 border border-white min-h-[500px] flex flex-col justify-center">

              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Your smart itinerary will appear here 🌍
              </h2>

              <p className="text-gray-600">
                Fill in your trip details and PlanMate AI will create
                a personalized travel experience for you.
              </p>

            </div>

          ) : (

            <>

              {/* TRAVEL PLAN */}
              <div className="bg-white/80 shadow-2xl rounded-3xl p-6 border border-white">

                <h2 className="text-2xl font-bold mb-4 text-gray-900">
                  Your Travel Plan 🌍
                </h2>

                <div className="grid gap-2 text-gray-700">

                  <p>
                    <strong>Destination:</strong> {plan.destination}
                  </p>

                  <p>
                    <strong>Start Date:</strong> {plan.startDate}
                  </p>

                  <p>
                    <strong>End Date:</strong> {plan.endDate}
                  </p>

                  <p>
                    <strong>Trip Duration:</strong> {plan.days} days
                  </p>

                  <p>
                    <strong>Budget:</strong> ₹{plan.budget}
                  </p>

                  <p>
                    <strong>Interests:</strong> {plan.interests}
                  </p>

                  <p>
                    <strong>Weather:</strong> {plan.weather}
                  </p>

                </div>

                <p className="mt-4 text-gray-600">
                  {plan.summary}
                </p>

              </div>

              {/* DAY-WISE ITINERARY */}
              <div className="bg-white/80 shadow-2xl rounded-3xl p-6 border border-white">

                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  Day-wise Itinerary
                </h3>

                <div className="space-y-3">

                  {plan.itinerary.length > 0 ? (

                    plan.itinerary.map((day, i) => (

                      <div
                        key={i}
                        className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100"
                      >
                        {day}
                      </div>

                    ))

                  ) : (

                    <div className="p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600">
                      Could not generate itinerary properly.
                    </div>

                  )}

                </div>

              </div>

              {/* BUDGET BREAKDOWN */}
              <div className="bg-white/80 shadow-2xl rounded-3xl p-6 border border-white">

                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  Budget Breakdown 💰
                </h3>

                <div className="grid grid-cols-2 gap-4">

                  <div className="bg-sky-50 p-4 rounded-2xl border border-sky-100">
                    <p className="text-sm text-gray-500">Stay</p>
                    <p className="text-lg font-bold">
                      {plan.budgetBreakdown.stay}
                    </p>
                  </div>

                  <div className="bg-pink-50 p-4 rounded-2xl border border-pink-100">
                    <p className="text-sm text-gray-500">Food</p>
                    <p className="text-lg font-bold">
                      {plan.budgetBreakdown.food}
                    </p>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100">
                    <p className="text-sm text-gray-500">Transport</p>
                    <p className="text-lg font-bold">
                      {plan.budgetBreakdown.transport}
                    </p>
                  </div>

                  <div className="bg-green-50 p-4 rounded-2xl border border-green-100">
                    <p className="text-sm text-gray-500">Activities</p>
                    <p className="text-lg font-bold">
                      {plan.budgetBreakdown.activities}
                    </p>
                  </div>

                </div>

              </div>

              {/* TRAVEL TIP */}
              <div className="bg-gradient-to-r from-indigo-600 to-sky-500 text-white shadow-2xl rounded-3xl p-6">

                <h3 className="text-xl font-bold mb-2">
                  Travel Tip ☀️
                </h3>

                <p>{plan.tip}</p>

              </div>

              {/* NEW: SAVE TRIP BUTTON */}
              <button
                onClick={saveTrip}
                disabled={saving || isSaved || loading}
                className={`w-full py-4 rounded-2xl font-semibold text-white shadow-lg transition ${
                  isSaved
                    ? "bg-green-600 cursor-not-allowed"
                    : "bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60"
                }`}
              >
                {saving
                  ? "Saving your trip..."
                  : isSaved
                  ? "✓ Trip Saved"
                  : "Save Trip ❤️"}
              </button>

              {isSaved && (
                <p className="text-center text-green-600 font-medium">
                  Trip saved successfully! Find it in My Trips.
                </p>
              )}

            </>

          )}

        </div>
      </div>
    </main>
  );
}