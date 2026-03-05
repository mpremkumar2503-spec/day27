import { useState, useMemo } from "react";

function MemoTask5() {

  const [theme, setTheme] = useState(false);

  const numbers = [5,8,3,9,1,4,7];

  const sorted = useMemo(() => {

    return [...numbers].sort((a,b)=>a-b);

  }, [numbers]);

  return (
    <div>

      <button onClick={()=>setTheme(!theme)}>
        Toggle Theme
      </button>

      {sorted.map((n,i)=>(
        <p key={i}>{n}</p>
      ))}

    </div>
  );
}

export default MemoTask5;