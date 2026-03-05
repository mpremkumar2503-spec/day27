import { useState, useMemo } from "react";

function MemoTask4() {

  const [num, setNum] = useState(1);
  const [theme, setTheme] = useState(false);

  const factorial = useMemo(() => {

    function fact(n) {
      return n <= 1 ? 1 : n * fact(n - 1);
    }

    return fact(num);

  }, [num]);

  return (
    <div>

      <input
        type="number"
        onChange={(e) => setNum(Number(e.target.value))}
      />

      <button onClick={() => setTheme(!theme)}>
        Toggle Theme
      </button>

      <p>Factorial: {factorial}</p>

    </div>
  );
}

export default MemoTask4;