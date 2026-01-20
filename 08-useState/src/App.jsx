import React, { useState } from "react";

const App = () => {
  const [num, setNum] = useState(0);

  const increase = () => {
    setNum(prev => prev + 1);
  };

  const decrease = () => {
    setNum(prev => (prev > 0 ? prev - 1 : 0));
  };

  const reset = () => {
    setNum(0);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-4 bg-gray-900">
      
      <h1 className="h-20 w-64 bg-black text-white text-4xl flex items-center justify-center rounded-lg">
        Count: {num}
      </h1>

      <div className="flex gap-4">
        <button
          className="h-12 w-24 bg-emerald-500 text-white rounded-md"
          onClick={increase}
        >
          Increase
        </button>

        <button
          className="h-12 w-24 bg-amber-400 text-white rounded-md"
          onClick={decrease}
        >
          Decrease
        </button>

        <button
          className="h-12 w-24 bg-red-500 text-white rounded-md"
          onClick={reset}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default App;
