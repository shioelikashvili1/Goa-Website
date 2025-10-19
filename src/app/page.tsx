"use client";
import { useState } from "react";

export default function Home() {
  const [data, setData] = useState<
    {
      todo: string;
    }[]
  >([
    {
      todo: "",
    },
  ]);
  const [inp, setInt] = useState<string>("");

  const handleAddTodo = (e: any) => {
    e.preventDefault();
    console.log(data);
    setData([...data, { todo: inp }]);
  };
  return (
    <div className="flex ">
      <form className="flex flex-col">
        <input
          className="border rounded px-2 py-1"
          placeholder="enter to do"
          value={inp}
          onChange={(e: any) => setInt(e.target.value)}
        />
        <button
          onClick={handleAddTodo}
          className="border px-2 active:bg-black/10"
        >
          add to do
        </button>
        {/*### data pass #### */}
      </form>

      <div>
        <h2 className="font-bold">TODO</h2>
        {data.map((i, index) => (
          <div key={index + ""}>{i.todo}</div>
        ))}
      </div>
    </div>
  );
}
