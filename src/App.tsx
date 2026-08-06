import type { JSX } from "react/jsx-runtime";
import "./App.scss";
import BusinessCard from "./components/BusinessCard/BusinessCard";

function App(): JSX.Element {
  return (
    <main className="main">
      <BusinessCard />
    </main>
  );
}

export default App;
