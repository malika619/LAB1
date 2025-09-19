import React, { useState } from 'react';
import '../styles/Sales.css';

const Sales = () => {
  const [sales, setSales] = useState([]); // start empty
  const [newSale, setNewSale] = useState({
    product: '',
    quantity: 1,
    price: 0,
    date: new Date().toISOString().split('T')[0]
  });
  const [editingId, setEditingId] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewSale({
      ...newSale,
      [name]: value,
      total:
        name === 'quantity' || name === 'price'
          ? name === 'quantity'
            ? value * newSale.price
            : newSale.quantity * value
          : newSale.quantity * newSale.price
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const saleWithId = {
      ...newSale,
      id: Date.now(),
      total: newSale.quantity * newSale.price
    };
    setSales([saleWithId, ...sales]);
    setNewSale({
      product: '',
      quantity: 1,
      price: 0,
      date: new Date().toISOString().split('T')[0]
    });
  };

  const handleDelete = (id) => {
    setSales(sales.filter((sale) => sale.id !== id));
  };

  const toggleEdit = (id) => {
    setEditingId(editingId === id ? null : id);
  };

  const handleEditChange = (e, id) => {
    const { name, value } = e.target;
    setSales(
      sales.map((sale) =>
        sale.id === id
          ? { ...sale, [name]: value, total: sale.quantity * sale.price }
          : sale
      )
    );
  };

  return (
    <div className="sales-container" style={{ display: 'flex', gap: '20px' }}>
      {/* Left side: Record new sale */}
      <div className="sales-form" style={{ flex: 1 }}>
        <h2>Record New Sale</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product</label>
            <input
              type="text"
              name="product"
              value={newSale.product}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Quantity</label>
            <input
              type="number"
              name="quantity"
              min="1"
              value={newSale.quantity}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Price ($)</label>
            <input
              type="number"
              name="price"
              step="0.01"
              min="0"
              value={newSale.price}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={newSale.date}
              onChange={handleInputChange}
              required
            />
          </div>
          <button type="submit">➕ Record Sale</button>
        </form>
      </div>

      {/* Right side: Recent Sales */}
      <div className="sales-list" style={{ flex: 1 }}>
        <h2>Recent Sales</h2>
        {sales.length === 0 ? (
          <p>No sales recorded yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((sale) => (
                <tr key={sale.id}>
                  <td>{sale.id}</td>
                  <td>
                    {editingId === sale.id ? (
                      <input
                        type="text"
                        name="product"
                        value={sale.product}
                        onChange={(e) => handleEditChange(e, sale.id)}
                      />
                    ) : (
                      sale.product
                    )}
                  </td>
                  <td>
                    {editingId === sale.id ? (
                      <input
                        type="number"
                        name="quantity"
                        value={sale.quantity}
                        onChange={(e) => handleEditChange(e, sale.id)}
                      />
                    ) : (
                      sale.quantity
                    )}
                  </td>
                  <td>
                    {editingId === sale.id ? (
                      <input
                        type="number"
                        name="price"
                        value={sale.price}
                        onChange={(e) => handleEditChange(e, sale.id)}
                      />
                    ) : (
                      `R{sale.price.toFixed(2)}`
                    )}
                  </td>
                  <td>R{sale.total.toFixed(2)}</td>
                  <td>{sale.date}</td>
                  <td>
                    <button onClick={() => toggleEdit(sale.id)}>
                      {editingId === sale.id ? '💾 Save' : '✏️ Update'}
                    </button>
                    <button onClick={() => handleDelete(sale.id)}>🗑️ Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Sales;
