import { useState, useMemo } from "react";

function MemoTask3() {

  const [search, setSearch] = useState("");

  const items = Array.from({ length: 1000 }, (_, i) => "Item " + i);

  const filtered = useMemo(() => {

    return items.filter(item =>
      item.toLowerCase().includes(search.toLowerCase())
    );

  }, [search]);

  return (
    <div>

      <input
        placeholder="Search"
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map((item, i) => (
        <p key={i}>{item}</p>
      ))}

    </div>
  );
}

export default MemoTask3;