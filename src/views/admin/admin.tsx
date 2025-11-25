import { Back } from "@/components/back";
import { useState } from "react";

export function Admin() {
  const [nums, setNums] = useState<number[]>([]);

  const drawNum = () => {
    if (nums.length === 90) {
      return;
    }

    let added = false;
    while (!added) {
      const tempNew = Math.floor(Math.random() * 100) % 90;
      const idx = nums.findIndex((x) => x === tempNew);
      if (idx === -1) {
        setNums([tempNew, ...nums]);
        added = true;
        break;
      }
    }
  };

  return (
    <div className="flex flex-col gap-y-5 w-full h-full items-center bg-gray-900 text-white">
      <div className="flex-initial">
        <Back />
      </div>

      <div>
        <button
          className="px-2 py-1 border border-white rounded"
          onClick={drawNum}
          disabled={nums.length === 90}
        >
          Draw Num
        </button>
      </div>

      <div className="flex flex-col gap-y-4">
        <div className="flex flex-row gap-x-4">
          <div>3</div>
          <div>
            <input className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" />
          </div>
        </div>
        <div className="flex flex-row gap-x-4">
          <div>4</div>
          <div>
            <input className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" />
          </div>
        </div>
        <div className="flex flex-row gap-x-4">
          <div>5</div>
          <div>
            <input className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-8 gap-4 w-full">
        {nums.map((x) => (
          <div className="p-1 border-white grid-cols-1 justify-center items-center rounded border flex">
            {x}
          </div>
        ))}
      </div>
    </div>
  );
}
