import { Route, Router, Routes } from "react-router-dom";
import "./index.css";
import { Admin } from "./views/admin";
import { Game } from "./views/game";
import { Start } from "./views/start";

export function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/game" element={<Game />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </>
  );
}

export default App;
