import React from "react";

const OrderCard = ({ order, changeStatus, deleteOrder }) => {
  const statusClass =
    order.status === "Em Preparação"
      ? "status-preparacao"
      : order.status === "Pronto"
      ? "status-pronto"
      : "status-entregue";

  return (
    <li>
      <div>
        <strong>{order.product}</strong> x {order.quantity} - €{order.total.toFixed(2)}
        <span className={`status-badge ${statusClass}`}>{order.status}</span>
      </div>
      <div>
        <button onClick={() => changeStatus(order.id)}>Mudar Status</button>
        <button onClick={() => deleteOrder(order.id)}>Remover</button>
      </div>
    </li>
  );
};

export default OrderCard;
