"use client";

import { useState } from "react";

export default function Home() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const analyzeCode = async () => {
    setIsLoading(true);
    setResult("");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResult(data.result ?? "No response from AI");

    } catch (error) {
      setResult(
        `Error: ${
          error instanceof Error
            ? error.message
            : "Could not connect to API"
        }`
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-zinc-950 p-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">

        <header>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            AI Code Analyzer
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Paste your code snippet below to get an instant analysis.
          </p>
        </header>

        <section className="flex flex-col gap-2">
          <label className="font-semibold text-gray-700 dark:text-gray-300">
            Source Code
          </label>
          <textarea
            className="w-full h-80 p-4 font-mono text-sm border rounded-lg"
            placeholder="// Paste your code here..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </section>

        <button
          onClick={analyzeCode}
          disabled={isLoading || !code.trim()}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg disabled:opacity-50"
        >
          {isLoading ? "Analyzing..." : "Analyze Code"}
        </button>

        {result && (
          <section className="mt-4 p-6 border rounded-lg bg-white dark:bg-zinc-900">
            <h2 className="text-xl font-bold mb-4">
              Analysis Results
            </h2>
            <div className="whitespace-pre-wrap text-gray-800 dark:text-zinc-300">
              {result}
            </div>
          </section>
        )}

      </div>
    </main>
  );
}