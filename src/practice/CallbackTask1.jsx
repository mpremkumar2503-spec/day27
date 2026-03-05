import { useState, useCallback } from "react";

function Child({ increment }) {
  console.log("Child Rendered");

  return <button onClick={increment}>Increment</button>;
}

function CallbackTask1() {

  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState(false);

  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <div>

      <Child increment={increment} />

      <button onClick={() => setTheme(!theme)}>
        Toggle Theme
      </button>

      <p>{count}</p>

    </div>
  );
}

export default CallbackTask1;