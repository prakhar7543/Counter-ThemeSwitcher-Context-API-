import React, { createContext, useContext } from "react";
import { CounterContext, CounterProvider } from "./counterContext";

export default function CounterApp() {
  let { count, setCount } = useContext(CounterContext);

  let handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  let handleDecrement = () => {
    setCount((prev) => prev - 1);
  };

  return (
    <main className="mt-[100px] bg-amber-300 w-[500px] h-[200px] flex flex-col items-center justify-center dark:bg-black dark:text-white rounded-2xl">
      <h1>Counter App</h1>
      <h1>Count: {count}</h1>
      <div>
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleDecrement}>Decrement</button>
      </div>
    </main>
  );
}
