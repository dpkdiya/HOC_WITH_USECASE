import React from "react";

export const UserList = ({ users }) => (
  <ul>
    {users.map((u) => (
      <li key={u.id}>{u.name}</li>
    ))}
  </ul>
);

export const ProductTable = ({ products }) => (
  <table>
    <thead>
      <tr>
        <th>Product</th>
        <th>Price ($)</th>
      </tr>
    </thead>
    <tbody>
      {products.map((p) => (
        <tr key={p.id}>
          <td>{p.name}</td>
          <td>{p.price}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

export const Orders = ({ orders }) => (
  <ol>
    {orders.map((o) => (
      <li key={o.id}>
        {o.item} — Qty: {o.quantity}
      </li>
    ))}
  </ol>
);
