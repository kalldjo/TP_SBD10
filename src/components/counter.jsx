import { useState, useEffect } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  // Alert kalau kelipatan 10
  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`${count} habis dibagi 10`);
    }
  }, [count]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 text-center">

      {/* Title */}
      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        Counter Demo
      </h2>

      {/* Divider */}
      <div className="w-full h-[2px] bg-gray-300 mb-10"></div>

      {/* Angka */}
      <h1 className="text-6xl font-bold mb-8">
        {count}
      </h1>

      {/* Button */}
      <div className="flex justify-center gap-4">
        
        <button
          onClick={() => setCount(count - 1)}
          className="bg-slate-700 text-white px-4 py-2 rounded hover:bg-slate-800 transition"
        >
          -
        </button>

        <button
          onClick={() => setCount(count + 1)}
          className="bg-slate-700 text-white px-4 py-2 rounded hover:bg-slate-800 transition"
        >
          +
        </button>

        <button
          onClick={() => setCount(0)}
          className="bg-slate-700 text-white px-5 py-2 rounded hover:bg-slate-800 transition"
        >
          Reset
        </button>

      </div>
    </div>
  );
};

export default Counter;