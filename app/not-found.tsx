import Link from "next/link";
import React from "react";

const NotFound = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-red-100 px-4 py-10">
      <div className="flex w-full max-w-lg flex-col items-center rounded-2xl border border-green-700/20 bg-white px-6 py-8 text-center shadow-lg sm:px-10 sm:py-12">
        {/* broken product illustration */}
        <svg
          viewBox="0 0 320 240"
          role="img"
          aria-label="ভাঙা পণ্যের ঝুড়ি"
          className="h-auto w-56 sm:w-72"
        >
          {/* ground shadow */}
          <ellipse cx="160" cy="222" rx="125" ry="9" className="fill-green-700/15" />

          {/* tilted basket */}
          <g transform="rotate(-10 150 160)">
            {/* basket body */}
            <path
              d="M72 124 H228 L208 200 Q206 212 194 212 H106 Q94 212 92 200 Z"
              className="fill-green-700"
            />
            {/* slats */}
            <g className="stroke-white" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round">
              <line x1="112" y1="132" x2="116" y2="204" />
              <line x1="150" y1="132" x2="150" y2="204" />
              <line x1="188" y1="132" x2="184" y2="204" />
            </g>
            {/* rim */}
            <rect x="64" y="114" width="172" height="14" rx="7" className="fill-green-800" />
            {/* broken handle: two pieces with a gap */}
            <path
              d="M100 114 C98 84 122 68 146 68"
              className="stroke-green-800"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M172 72 C192 80 202 96 200 114"
              className="stroke-green-800"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            {/* crack sparks */}
            <g className="stroke-red-500" strokeWidth="3" strokeLinecap="round">
              <line x1="154" y1="58" x2="152" y2="48" />
              <line x1="162" y1="62" x2="170" y2="54" />
              <line x1="152" y1="70" x2="142" y2="76" />
            </g>
            {/* crack on the basket */}
            <path
              d="M150 128 L142 150 L156 162 L146 190"
              className="stroke-white"
              strokeWidth="3"
              fill="none"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>

          {/* spilled items */}
          <circle cx="252" cy="204" r="16" className="fill-red-500" />
          <circle cx="246" cy="198" r="4" fill="white" fillOpacity="0.5" />
          <path d="M250 188 q6 -8 14 -6 q-4 8 -14 6 z" className="fill-green-700" />

          <circle cx="288" cy="212" r="10" fill="#fbbf24" />
          <circle cx="284" cy="208" r="3" fill="white" fillOpacity="0.5" />

          <path d="M222 214 q10 -16 24 -6 q-6 14 -24 6 z" className="fill-green-600" />

          {/* broken price tag */}
          <g>
            <path
              d="M20 156 H62 L54 172 L64 184 L56 200 H20 Z"
              className="fill-red-200 stroke-red-500"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="168" r="4" fill="white" className="stroke-red-500" strokeWidth="2" />
            <g transform="rotate(10 90 190)">
              <path
                d="M74 160 H116 V204 H66 L76 188 L68 176 Z"
                className="fill-red-200 stroke-red-500"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <text
                x="96"
                y="190"
                textAnchor="middle"
                fontSize="22"
                fontWeight="700"
                className="fill-red-700"
              >
                ?
              </text>
            </g>
          </g>
        </svg>

        {/* text */}
        <h1 className="mt-4 bg-gradient-to-r from-green-800 to-green-500 bg-clip-text text-6xl font-extrabold text-transparent sm:text-7xl">
          ৪০৪
        </h1>
        <h2 className="mt-2 text-xl font-bold text-green-900 sm:text-2xl">
          পণ্যটি খুঁজে পাওয়া যায়নি
        </h2>
        <p className="mt-2 max-w-sm text-sm text-green-900/80 sm:text-base">
          আপনি যে পাতাটি খুঁজছেন সেটি নেই, অথবা সরিয়ে ফেলা হয়েছে।
        </p>

        <Link
          href="/"
          className="mt-6 rounded-lg bg-green-700 px-6 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-green-800 sm:text-base"
        >
          হোমে ফিরে যান
        </Link>
      </div>
    </main>
  );
};

export default NotFound;