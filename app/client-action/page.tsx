"use client";

import { someAction } from "@/actions/some-action";
import { startTransition, useActionState } from "react";

export default function Page() {
  const [state, action, pending] = useActionState(someAction, 0);

  if (pending) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <p>Current Value: {state}</p>
      <button onClick={() => startTransition(action)}>Increment</button>
    </div>
  );
}
