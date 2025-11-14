import { NavLink } from "react-router-dom";

export function Start() {
  return (
    <>
      <div className="flex flex-col gap-y-5 w-full h-full justify-center items-center bg-gray-900 text-white">
        <button className="rounded border-white border py-1 px-2 hover:text-white/90 hover:border-white/90">
          <NavLink to="/game">Spiel</NavLink>
        </button>
        <button className="rounded border-white border py-1 px-2 hover:text-white/90 hover:border-white/90">
          <NavLink to="/admin">Admin</NavLink>
        </button>
      </div>
    </>
  );
}
