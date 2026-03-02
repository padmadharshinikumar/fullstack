import React, { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  // Mounting
  useEffect(() => {
    console.log("Component Mounted ✅");

    // Unmounting cleanup
    return () => {
      console.log("Component Unmounted ❌");
    };
  }, []);

  // Updating
  useEffect(() => {
    if (count !== 0) {
      console.log("Component Updated 🔄");
    }
  }, [count]);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default Counter;