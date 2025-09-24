// app/page.tsx
"use client";
import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<string | null>(null);

  // Simple Narrow AI Example (Sentiment Checker)
  const checkSentiment = () => {
    if (text.toLowerCase().includes("good") || text.toLowerCase().includes("happy")) {
      setResult("😊 Positive Sentiment");
    } else if (text.toLowerCase().includes("bad") || text.toLowerCase().includes("sad")) {
      setResult("☹️ Negative Sentiment");
    } else {
      setResult("😐 Neutral Sentiment");
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      {/* Heading */}
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        ANI Project – Simple Sentiment AI
      </h1>

      {/* Picture */}
      <Image
        src="/ai-pic5.jpeg" // apni public folder me "ai-pic.jpeg" save karna
        alt="ANI AI"
        width={200}
        height={200}
        className="rounded-lg shadow-md mb-6"
      />

      {/* Input Section */}
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a sentence..."
          className="border rounded px-3 py-2 mb-4"
        />
  
        {/* Button to check sentiment */}
        <button
          onClick={checkSentiment}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
        >
          Check Sentiment
        </button>
  
        {/* Display Result */}
        {result && (
          <div className="text-xl font-semibold mt-2">{result}</div>
        )}
            </main>
        );
      }
