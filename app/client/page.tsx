"use client";

// import { getSomeData } from "@/data-access/data-type-3";
import { useState, useEffect } from "react";

// type StateType = Awaited<ReturnType<typeof getSomeData>>;

export default function Page() {
  // const [data, setData] = useState<StateType | null>(null);

  // useEffect(() => {
  //   async function fetchData() {
  //     const fetchedData = await getSomeData();
  //     setData(fetchedData);
  //   }

  //   fetchData();
  // });

  /* if (!data) {
    return <div>Loading...</div>;
  } */

  return <pre>{JSON.stringify("", null, 2)}</pre>;
}
