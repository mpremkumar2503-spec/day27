import { useState, useCallback } from "react";

function CallbackTask2() {

  const [items, setItems] = useState(["A","B","C"]);

  const deleteItem = useCallback((item) => {

    setItems(prev => prev.filter(i => i !== item));

  }, []);

  return (
    <div>

      {items.map(i => (
        <div key={i}>
          {i}
          <button onClick={() => deleteItem(i)}>
            Delete
          </button>
        </div>
      ))}

    </div>
  );
}

export default CallbackTask2;