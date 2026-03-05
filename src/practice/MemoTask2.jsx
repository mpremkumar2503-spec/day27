import { useEffect, useState, useMemo } from "react";

function MemoTask2() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));

  }, []);

  const totalPrice = useMemo(() => {

    return products.reduce((sum, p) => sum + p.price, 0);

  }, [products]);

  return (
    <div>

      <h2>Total Price: {totalPrice}</h2>

      {products.map(p => (
        <p key={p.id}>{p.title}</p>
      ))}

    </div>
  );
}

export default MemoTask2;