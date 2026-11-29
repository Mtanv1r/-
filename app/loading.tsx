import React from "react";

const products = ["🍚", "🐟", "🥬", "🍗", "🥚", "🌶️"];

const Loading = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-red-100 px-4">
      {/* orbit */}
      <div className="relative h-44 w-44 sm:h-56 sm:w-56">
        {/* orbit ring */}
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-green-700/40" />

        {/* center */}
        <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-green-700 text-3xl shadow-lg sm:h-20 sm:w-20 sm:text-4xl">
          🛒
        </div>

        {/* rotating products */}
        <div
          className="absolute inset-0 animate-spin motion-reduce:animate-none"
          style={{ animationDuration: "8s" }}
        >
          {products.map((item, i) => {
            const angle = (360 / products.length) * i * (Math.PI / 180);
            const left = 50 + 50 * Math.sin(angle);
            const top = 50 - 50 * Math.cos(angle);

            return (
              <span
                key={i}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                {/* counter-rotate so emoji stay upright */}
                <span
                  className="flex h-10 w-10 animate-spin items-center justify-center rounded-full border border-green-700/30 bg-white text-xl shadow-md motion-reduce:animate-none sm:h-12 sm:w-12 sm:text-2xl"
                  style={{ animationDuration: "8s", animationDirection: "reverse" }}
                >
                  {item}
                </span>
              </span>
            );
          })}
        </div>
      </div>

      {/* text */}
      <div className="text-center">
        <h1 className="text-xl font-bold text-green-800 sm:text-2xl">
          বাজার দর
        </h1>
        <p className="mt-1 flex items-center justify-center gap-1 text-sm text-green-900 sm:text-base">
          লোড হচ্ছে
          <span className="flex gap-1">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-green-700 [animation-delay:-0.3s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-green-700 [animation-delay:-0.15s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-green-700" />
          </span>
        </p>
      </div>
    </main>
  );
};

export default Loading;