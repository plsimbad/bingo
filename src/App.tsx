import { Route, Routes } from "react-router-dom";
import "./index.css";
import { Admin } from "./views/admin/admin";
import { Game } from "./views/game/game";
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
