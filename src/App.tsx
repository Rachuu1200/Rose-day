import './App.css'
"use client";
import { useState } from "react";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Think again 😄",
      "Come on babe",
      "Please?",
      "Don’t do this 😭",
      "I brought a rose for you 🌹",
      "My heart will break 💔",
      "Last chance mister",
      "I’m serious now 😤",
      "Okay I’m sad now",
      "Baby please",
      "You can’t say no",
      "Just say yes 😌",
      "Nooo 😢",
    ];

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="-mt-16 flex h-screen flex-col items-center justify-center text-center">
      {yesPressed ? (
        <>
          <img src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" />
          <div className="my-4 text-4xl font-bold">
            Happy Rose Day Ravi❤️🌹
            <br />
            I’m so lucky to have you in my life!
            <br />
          Distance doesn’t matter when feelings are real.
          </div>
        </>
      ) : (
        <>
          <img
            className="h-[200px]"
            src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif"
          />

          <h1 className="my-4 text-4xl font-semibold">
            Will you accept this rose from me? 🌹
          </h1>

          <p className="mb-4 text-lg text-gray-600">
            Every moment we talk feels special, and I want many more with you.
          </p>

          <div className="flex items-center">
            <button
              className="mr-4 rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-700"
              style={{ fontSize: yesButtonSize }}
              onClick={() => setYesPressed(true)}
            >
              Yes ❤️
            </button>

            <button
              onClick={handleNoClick}
              className="rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
            >
              {noCount === 0 ? "No" : getNoButtonText()}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
