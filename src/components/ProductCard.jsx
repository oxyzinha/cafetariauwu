import React from "react";

const ProductCard = ({ product, addOrder }) => (
  <div className="card">
    <h3>{product.name}</h3>
    <p>Preço: €{product.price.toFixed(2)}</p>
    <p>Disponível: {product.available ? "Sim" : "Não"}</p>
    <button onClick={() => addOrder(product)} disabled={!product.available}>
      Adicionar ao Pedido
    </button>
  </div>
);

export default ProductCard;
