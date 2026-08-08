import { useState, useEffect } from "react";
import { Power } from "lucide-react";

export default function PokedexIntro({ onComplete }) {
  const [isReady, setIsReady] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    setTimeout(() => {
      onComplete?.();
    }, 650);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 select-none transition-opacity duration-500 ${
        isOpening ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div
        className={`fixed inset-0 pointer-events-none z-50 ${
          isOpening ? "flash-cyan-active" : "opacity-0"
        }`}
      />

      <div
        onClick={handleOpen}
        className={`relative cursor-pointer group transition-transform duration-500 ${
          isOpening ? "scale-110" : "hover:scale-105"
        }`}
      >
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-cyan-500/20 blur-xl rounded-full transition-all duration-500 group-hover:bg-cyan-400/40 group-hover:w-full" />

        {/* SVG du Logo Pokédex */}
        <svg
          className="w-72 h-72 md:w-96 md:h-96 drop-shadow-2xl"
          viewBox="0 0 280 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Coque Rouge */}
          <rect
            x="10"
            y="10"
            width="260"
            height="260"
            rx="52"
            fill="#DC0A2D"
            stroke="#9B0B21"
            strokeWidth="4"
          />
          <rect
            x="14"
            y="14"
            width="252"
            height="252"
            rx="48"
            fill="url(#red-gradient)"
          />


          <path
            d="M 10 190 L 160 190 C 180 190 190 205 205 205 L 270 205 L 270 240 C 270 255 255 270 240 270 L 40 270 C 25 270 10 255 10 240 Z"
            fill="#8F061E"
          />

          <circle
            cx="215"
            cy="65"
            r="22"
            fill="#FEB800"
            stroke="#B88300"
            strokeWidth="3"
          />
          <circle cx="210" cy="60" r="7" fill="#FFE680" opacity="0.8" />

          <circle
            cx="110"
            cy="105"
            r="62"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <circle
            cx="110"
            cy="105"
            r="48"
            fill="url(#cyan-lens-grad)"
            stroke="#0284C7"
            strokeWidth="3"
            className="animate-pulse"
          />
          <circle cx="95" cy="90" r="12" fill="#FFFFFF" opacity="0.75" />
          <circle cx="120" cy="120" r="10" fill="#FFFFFF" opacity="0.9" />

          <g className="animate-spin origin-[110px_105px]">
            <circle
              cx="110"
              cy="105"
              r="55"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="7"
              strokeDasharray="80 260"
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 6px #00F0FF)" }}
            />
          </g>

          <defs>
            <linearGradient
              id="red-gradient"
              x1="10"
              y1="10"
              x2="270"
              y2="270"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FF1E43" />
              <stop offset="100%" stopColor="#C20827" />
            </linearGradient>

            <radialGradient
              id="cyan-lens-grad"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(100 95) rotate(45) scale(60)"
            >
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="60%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0369A1" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div className="mt-8 text-center space-y-4">
        {!isReady ? (
          <div className="flex items-center gap-3 text-cyan-400 font-medium text-lg tracking-wider">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <span>Initialisation of Pokédex...</span>
          </div>
        ) : (
          <button
            onClick={handleOpen}
            className="flex items-center gap-2 px-8 py-3 bg-linear-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 text-white font-bold rounded-full shadow-lg shadow-red-600/40 hover:shadow-cyan-500/50 hover:scale-105 active:scale-95 transition-all duration-300 border border-red-400/40 cursor-pointer"
          >
            <Power className="w-5 h-5" />
            <span>Open the Pokedex</span>
          </button>
        )}
      </div>
    </div>
  );
}