import { useState, useMemo } from "react";

function MemoTask1() {

  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState("light");

  const heavyCalculation = useMemo(() => {

    let total = 0;

    for (let i = 0; i < 100000000; i++) {
      total += i;
    }

    return total + count;

  }, [count]);

  return (
    <div>

      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() =>
        setTheme(theme === "light" ? "dark" : "light")
      }>
        Toggle Theme
      </button>

      <p>Heavy Result: {heavyCalculation}</p>

    </div>
  );
}

export default MemoTask1;