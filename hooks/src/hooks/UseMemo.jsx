import { useState, useMemo } from "react";

function UseMemo() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);
 

  // Expensive calculation
  const filteredProducts = useMemo(() => {
    console.log("Filtering products...");

    return {
        products: ["Apple", "Banana", "Orange", "Mango", "Grapes"]
    }
  }, [search]);

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search product"
      />

      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
      {console.log("UseMemo component is re-rendering")}

      
    </div>
  );
}

export default UseMemo;