import React, { useState } from "react";
import "./Card.css";

function Card({ name }) {
  const [quantity, setQuantity] = useState(0);

  return (
    <div className="card">
      <h2>{name}</h2>

      <h3>Qty: {quantity}</h3>

      {quantity === 0 && <p style={{ color: "yellow" }}>Out of Stock</p>}

      <div className="btn-group">
        <button onClick={() => setQuantity(quantity + 1)}>+</button>
        <button onClick={() => quantity > 0 && setQuantity(quantity - 1)}>
          -
        </button>
      </div>
    </div>
  );
}

export default Card;