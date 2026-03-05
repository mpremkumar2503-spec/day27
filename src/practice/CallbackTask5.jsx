import React, { useState, useCallback } from "react";

const Child = React.memo(({ handleClick }) => {
  console.log("Child Rendered");

  return (
    <button onClick={handleClick}>
      Click
    </button>
  );
});

function CallbackTask5() {

  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  return (
    <div>

      <Child handleClick={handleClick} />

      <button onClick={() => setCount(count + 1)}>
        {count}
      </button>

    </div>
  );
}

export default CallbackTask5;