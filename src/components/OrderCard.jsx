import React from "react";
import OrderCard from "./OrderCard";

const OrderList = ({ orders, changeStatus, deleteOrder }) => (
  <div className="card">
    <h2>Encomendas</h2>
    {orders.length === 0 ? (
      <p>Nenhuma encomenda registada.</p>
    ) : (
      <ul>
        {orders.map((o) => (
          <OrderCard key={o.id} order={o} changeStatus={changeStatus} deleteOrder={deleteOrder} />
        ))}
      </ul>
    )}
  </div>
);

export default OrderList;
