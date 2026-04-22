import React from "react";

const Cart = ({ orders, changeStatus, deleteOrder }) => {
  const total = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="card">
      <h2>Carrinho</h2>
      {orders.length === 0 ? (
        <p>Nenhuma encomenda registada.</p>
      ) : (
        <>
          <ul>
            {orders.map((o) => (
              <li key={o.id} style={{ marginBottom: '1rem' }}>
                <div>
                  <strong>{o.product}</strong> x {o.quantity} - €{o.total.toFixed(2)}
                  <span className={`status-badge ${
                    o.status === "Em Preparação" ? "status-preparacao" :
                    o.status === "Pronto" ? "status-pronto" :
                    "status-entregue"
                  }`}>{o.status}</span>
                </div>
                <div>
                  <button className="add-btn" onClick={() => changeStatus(o.id)}>Mudar Status</button>
                  <button className="remove-btn" onClick={() => deleteOrder(o.id)}>Remover</button>
                </div>
              </li>
            ))}
          </ul>
          <h3>Total: €{total.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
};

export default Cart;
