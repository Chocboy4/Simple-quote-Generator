import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";



const localQuotes = [
  { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "Do not let what you cannot do interfere with what you can do.", author: "John Wooden" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "In the end, we will remember not the words of our enemies, but the silence of our friends.", author: "Martin Luther King Jr." },
  { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Change your thoughts and you change your world.", author: "Norman Vincent Peale" },
  { text: "Either you run the day or the day runs you.", author: "Jim Rohn" },
  { text: "What we achieve inwardly will change outer reality.", author: "Plutarch" },
  { text: "Everything you’ve ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Small deeds done are better than great deeds planned.", author: "Peter Marshall" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart.", author: "Roy T. Bennett" }
];

export default function RandomQuoteGenerator({ useApi = true, apiUrl = "https://api.quotable.io/random" }) {
  const [quote, setQuote] = useState(localQuotes[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchQuoteFromApi = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(apiUrl);
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setQuote({ text: data.content || data.quote || "(no text)", author: data.author || data.user || "Unknown" });
    } catch (err) {
      setError("Could not fetch quote. Using local quotes.");
      // fallback to local
      setQuote(randomLocalQuote());
    } finally {
      setLoading(false);
    }
  };

  const randomLocalQuote = () => {
    return localQuotes[Math.floor(Math.random() * localQuotes.length)];
  };

  const getNewQuote = async () => {
    if (useApi) {
      setQuote(randomLocalQuote());
    } else {
      setQuote(randomLocalQuote());
    }
  };

  useEffect(() => {
    // load a quote on mount
    (async () => {
      if (useApi) await fetchQuoteFromApi();
      else setQuote(randomLocalQuote());
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`"${quote.text}" — ${quote.author}`);
      // simple feedback: temporarily change button text or use browser alert
      alert("Quote copied to clipboard!");
    } catch (e) {
      alert("Copy failed.");
    }
  };

  const handleTweet = () => {
    const text = encodeURIComponent(`"${quote.text}" — ${quote.author}`);
    const url = `https://twitter.com/intent/tweet?text=${text}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-100 to-white p-6">
      <div className="max-w-2xl w-full">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Random Quote Generator</h1>
          <div className="text-sm text-slate-500">React + Tailwind</div>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={quote.text}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <p className="text-xl sm:text-2xl leading-relaxed text-slate-800">
                "<span className="font-medium">{quote.text}</span>"
              </p>

              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600">— {quote.author}</div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="px-3 py-1 rounded-md border border-slate-200 text-sm hover:bg-slate-50"
                    aria-label="Copy quote"
                  >
                    Copy
                  </button>

                  <button
                    onClick={handleTweet}
                    className="px-3 py-1 rounded-md border border-slate-200 text-sm hover:bg-slate-50"
                    aria-label="Tweet quote"
                  >
                    Tweet
                  </button>
                </div>
              </div>

              {/* {error && <div className="text-sm text-red-500">{error}</div>} */}

              <div className="flex items-center justify-between gap-4">
                {/* <div className="text-xs text-slate-400">Source: {useApi ? "quotable.io (with local fallback)" : "local quotes"}</div> */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={getNewQuote}
                    disabled={loading}
                    className="px-4 py-2 bg-slate-900 text-white rounded-full shadow hover:opacity-95 disabled:opacity-60"
                  >
                    {loading ? "Loading..." : "New Quote"}
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* <div className="mt-6 text-sm text-slate-500">Tip: pass <code>{`useApi={false}`}</code> to the component to disable remote fetch.</div> */}
      </div>
    </div>
  );
}
