import { useState } from "react";

function ProductSection({ products, setProducts }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const addProduct = () => {
    if (!name || !price) return alert("Preenche todos os campos!");

    const newProduct = {
      id: Date.now(),
      name,
      price: parseFloat(price),
    };
    setProducts([...products, newProduct]);
    setName("");
    setPrice("");
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const toggleAvailability = (id) => {
    setProducts(products.map(p => p.id === id ? {...p, available: !p.available} : p));
  };

  return (
    <div className="card">
      <h2>Produtos</h2>
      <input
        type="text"
        placeholder="Nome do produto"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Preço"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button onClick={addProduct}>Adicionar</button>

      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} - €{p.price.toFixed(2)}{" "}
            <button onClick={() => toggleAvailability(p.id)}>
              {p.available === false ? "Indisponível" : "Disponível"}
            </button>
            <button onClick={() => deleteProduct(p.id)}>Apagar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductSection;
