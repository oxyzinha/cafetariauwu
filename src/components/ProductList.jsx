import React from "react";

const ProductList = ({ products, addOrder }) => {
  return (
    <div className="left-panel">
      <h2>Menu</h2>

      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <img src={p.img} alt={p.name} />

            <h3>{p.name}</h3>
            <p>Preço: €{p.price.toFixed(2)}</p>
            <p>Disponível: {p.available ? "Sim" : "Não"}</p>

            <button
              className="add-btn"
              onClick={() => addOrder(p)}
              disabled={!p.available}
            >
              Adicionar ao Pedido
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;