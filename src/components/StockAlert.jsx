import React from "react";

const StockAlert = ({ stock }) => {
  const lowStock = stock.filter((s) => s.quantity <= s.alertMin);
  if (!lowStock.length) return null;

  return (
    <div className="card">
      <h2>Alertas de Stock</h2>
      <ul>
        {lowStock.map((s) => (
          <li key={s.id}>⚠️ {s.name} com apenas {s.quantity} unidades restantes!</li>
        ))}
      </ul>
    </div>
  );
};

export default StockAlert;
