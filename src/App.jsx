import MemoTask1 from "./practice/MemoTask1";
import MemoTask2 from "./practice/MemoTask2";
import MemoTask3 from "./practice/MemoTask3";
import MemoTask4 from "./practice/MemoTask4";
import MemoTask5 from "./practice/MemoTask5";

import CallbackTask1 from "./practice/CallbackTask1";
import CallbackTask2 from "./practice/CallbackTask2";
import CallbackTask3 from "./practice/CallbackTask3";
import CallbackTask4 from "./practice/CallbackTask4";
import CallbackTask5 from "./practice/CallbackTask5";

function App() {
  return (
    <div style={{ padding: "20px" }}>

      <h1>React useMemo & useCallback Tasks</h1>

      <hr />
      <h2>useMemo Task 1</h2>
      <MemoTask1 />

      <hr />
      <h2>useMemo Task 2</h2>
      <MemoTask2 />

      <hr />
      <h2>useMemo Task 3</h2>
      <MemoTask3 />

      <hr />
      <h2>useMemo Task 4</h2>
      <MemoTask4 />

      <hr />
      <h2>useMemo Task 5</h2>
      <MemoTask5 />

      <hr />
      <h2>useCallback Task 1</h2>
      <CallbackTask1 />

      <hr />
      <h2>useCallback Task 2</h2>
      <CallbackTask2 />

      <hr />
      <h2>useCallback Task 3</h2>
      <CallbackTask3 />

      <hr />
      <h2>useCallback Task 4</h2>
      <CallbackTask4 />

      <hr />
      <h2>useCallback Task 5</h2>
      <CallbackTask5 />

    </div>
  );
}

export default App;