"use client";
import { useState } from "react";

export default function LanguageGuidePage() {
  const [destination, setDestination] = useState("");
  const [nativeLang, setNativeLang] = useState("");
  const [proficiency, setProficiency] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a language tutor specializing in travel phrase guides. Generate a practical phrase guide for traveling to ${destination}, designed for a speaker of ${nativeLang}.

- Destination: ${destination}
- Your Native Language: ${nativeLang}
- Language Proficiency Level: ${proficiency}

Provide a comprehensive phrase guide covering:
1. Essential Greetings & Politeness — Hello, goodbye, please, thank you, excuse me, sorry in the local language
2. Getting Around — Directions, transportation, asking for the bus/train/taxi, buying tickets, where is...
3. Accommodation — Booking, check-in/out, WiFi password, room issues, housekeeping
4. Food & Dining — Ordering food, dietary restrictions, paying, tipping, compliments to the chef
5. Shopping & Bargaining — Prices, bargaining in local markets, sizes, refunds
6. Emergency & Health — Help!, call the police, hospital, pharmacy, lost passport
7. Numbers & Time — Numbers 1-100, days of the week, months, telling time
8. Common Slang & Informal Speech — Casual expressions locals use that aren't in textbooks
9. Things NOT to Say — Literal translations that are offensive or funny in the local language
10. Pronunciation Tips — How to actually pronounce difficult sounds, common mistakes to avoid

Format as a table or organized list with: English | Local Language | Pronunciation | When to Use.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(210, 70%, 55%)" }}>
            Language Phrase Guide Generator
          </h1>
          <p className="text-gray-400">Get essential phrases with pronunciation tips for any travel destination</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800 rounded-2xl p-6 space-y-4 shadow-xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Destination Country / Region</label>
              <input value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g. Morocco, Vietnam, Brazil" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Your Native Language</label>
              <select value={nativeLang} onChange={e => setNativeLang(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-400 transition">
                <option value="">Select language</option>
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
                <option value="German">German</option>
                <option value="Italian">Italian</option>
                <option value="Portuguese">Portuguese</option>
                <option value="Japanese">Japanese</option>
                <option value="Korean">Korean</option>
                <option value="Chinese">Chinese (Mandarin)</option>
                <option value="Arabic">Arabic</option>
                <option value="Russian">Russian</option>
                <option value="Hindi">Hindi</option>
                <option value="Dutch">Dutch</option>
                <option value="Swedish">Swedish</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Your Language Proficiency</label>
            <select value={proficiency} onChange={e => setProficiency(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-400 transition">
              <option value="Complete beginner">Complete beginner</option>
              <option value="Some basics learned">Some basics learned</option>
              <option value="Intermediate (can hold basic conversation)">Intermediate (can hold basic conversation)</option>
              <option value="Advanced (confident traveler)">Advanced (confident traveler)</option>
            </select>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(210, 70%, 55%)" }}>
            {loading ? "Generating Phrase Guide..." : "Generate Phrase Guide"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(210, 70%, 55%)" }}>Your Phrase Guide</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
