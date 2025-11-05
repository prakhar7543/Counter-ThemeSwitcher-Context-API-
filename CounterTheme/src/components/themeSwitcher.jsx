import React, { useContext } from "react";
import { CounterContext } from "./counterContext";
import { useEffect } from "react";

export default function ThemeSwitcher() {
  let { theme, setTheme } = useContext(CounterContext);

  useEffect(() => {
    if (theme === "dark") {
      let themeClass = document.querySelector("html");
      themeClass.classList.add("dark");
    } else {
      let themeClass = document.querySelector("html");
      themeClass.classList.remove("dark");
    }
  }, [theme]);

  let handleChange = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <nav className="flex justify-evenly items-center bg-gray-400 h-[60px] w-full  dark:bg-black dark:text-white ">
      <h1>Hello, Prakhar</h1>
      <button onClick={handleChange}>ChangeTheme</button>
    </nav>
  );
}
