import { Back } from "@/components/back";
import { useState } from "react";

enum GAMESTATE {
  INPUT,
  LOCKED,
}

export function Game() {
  const cols = [...Array(15).keys()];

  const [gamestate, setGamestate] = useState<GAMESTATE>(GAMESTATE.INPUT);
  const [fields, setFields] = useState<{ [key: string]: number }>({});
  const [crossedFields, setCrossFields] = useState<{ [key: string]: boolean }>(
    {},
  );

  const changeGamestate = (NEWSTATE: GAMESTATE) => setGamestate(NEWSTATE);

  const changeFields = (id: number, num: number) => {
    const temp = { ...fields };
    temp[id] = num;
    setFields(temp);
  };

  const crossField = (id: number) => {
    const temp = { ...crossedFields };
    temp[id] = !temp[id];
    setCrossFields(temp);
  };

  return (
    <div className="flex flex-col gap-y-5 w-full h-full items-center bg-gray-900 text-white">
      <div className="flex-initial">
        <Back />
      </div>

      <div className="grid grid-cols-5">
        {gamestate === GAMESTATE.INPUT &&
          cols.map((x) => (
            <div key={x} className="p-1 border-white border w-18">
              <input
                type="number"
                min={0}
                max={90}
                className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                onChange={(e) => changeFields(x, +e.target.value)}
              />
            </div>
          ))}

        {gamestate === GAMESTATE.LOCKED &&
          Object.values(fields).map((x) => (
            <div
              key={x}
              className="p-1 border-white border w-18"
              onClick={() => crossField(x)}
            >
              <div
                className={
                  (crossedFields[x] ? "text-red-500 border-red-500 " : "") +
                  "bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                }
              >
                {x}
              </div>
            </div>
          ))}
      </div>

      <div>
        {gamestate === GAMESTATE.LOCKED && (
          <button onClick={() => changeGamestate(GAMESTATE.INPUT)}>
            inputmode
          </button>
        )}

        {gamestate === GAMESTATE.INPUT && (
          <button onClick={() => changeGamestate(GAMESTATE.LOCKED)}>
            lock field
          </button>
        )}
      </div>
    </div>
  );
}
