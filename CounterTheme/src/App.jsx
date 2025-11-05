import "./App.css";
import React from "react";
import { CounterProvider } from "./components/counterContext";
import CounterApp from "./components/counterApp";
import ThemeSwitcher from "./components/themeSwitcher";

function App() {
  return (
    <CounterProvider>
      <ThemeSwitcher />
      <CounterApp />
    </CounterProvider>
  )
}

export default App;
