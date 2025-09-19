import React, { useState, useEffect } from 'react';
import '../styles/Inventory.css';

const Inventory = () => {
  const [inventory, setInventory] = useState([]); // start empty
  const [newItem, setNewItem] = useState({
    name: '',
    category: '',
    quantity: 0,
    unit: '',
    reorderLevel: 0
  });
  const [filter, setFilter] = useState('all');
  const [lowStock, setLowStock] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const low = inventory.filter(item => item.quantity <= item.reorderLevel);
    setLowStock(low);
  }, [inventory]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewItem({
      ...newItem,
      [name]: name === 'quantity' || name === 'reorderLevel' ? parseInt(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const itemWithId = {
      ...newItem,
      id: Date.now()
    };
    setInventory([...inventory, itemWithId]);
    setNewItem({
      name: '',
      category: '',
      quantity: 0,
      unit: '',
      reorderLevel: 0
    });
  };

  const handleUpdateQuantity = (id, change) => {
    setInventory(inventory.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + change);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const toggleEdit = (id) => {
    setEditingId(editingId === id ? null : id);
  };

  const handleEditChange = (e, id) => {
    const { name, value } = e.target;
    setInventory(inventory.map(item =>
      item.id === id ? { ...item, [name]: name === 'quantity' || name === 'reorderLevel' ? parseInt(value) : value } : item
    ));
  };

  const handleDelete = (id) => {
    setInventory(inventory.filter(item => item.id !== id));
  };

  const filteredInventory = filter === 'all'
    ? inventory
    : filter === 'low'
      ? lowStock
      : inventory.filter(item => item.category.toLowerCase() === filter.toLowerCase());

  return (
    <div className="inventory-container">
      <div className="inventory-form">
        <h2>Add New Item</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={newItem.name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={newItem.category}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Quantity</label>
            <input
              type="number"
              name="quantity"
              min="0"
              value={newItem.quantity}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Unit</label>
            <input
              type="text"
              name="unit"
              value={newItem.unit}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Reorder Level</label>
            <input
              type="number"
              name="reorderLevel"
              min="0"
              value={newItem.reorderLevel}
              onChange={handleInputChange}
              required
            />
          </div>
          <button type="submit">➕ Add Item</button>
        </form>
      </div>

      <div className="inventory-list">
        <div className="inventory-header">
          <h2>Inventory Items</h2>
          <div className="filter-controls">
            <button
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={filter === 'low' ? 'active' : ''}
              onClick={() => setFilter('low')}
            >
              Low Stock
            </button>
            <button
              className={filter === 'ingredients' ? 'active' : ''}
              onClick={() => setFilter('ingredients')}
            >
              Ingredients
            </button>
            <button
              className={filter === 'supplies' ? 'active' : ''}
              onClick={() => setFilter('supplies')}
            >
              Supplies
            </button>
          </div>
        </div>

        {filteredInventory.length === 0 ? (
          <p>No inventory items yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Unit</th>
                <th>Reorder Level</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.map(item => (
                <tr key={item.id} className={item.quantity <= item.reorderLevel ? 'low-stock' : ''}>
                  <td>{item.id}</td>
                  <td>
                    {editingId === item.id ? (
                      <input
                        type="text"
                        name="name"
                        value={item.name}
                        onChange={(e) => handleEditChange(e, item.id)}
                      />
                    ) : (
                      item.name
                    )}
                  </td>
                  <td>
                    {editingId === item.id ? (
                      <input
                        type="text"
                        name="category"
                        value={item.category}
                        onChange={(e) => handleEditChange(e, item.id)}
                      />
                    ) : (
                      item.category
                    )}
                  </td>
                  <td>
                    {editingId === item.id ? (
                      <input
                        type="number"
                        name="quantity"
                        value={item.quantity}
                        onChange={(e) => handleEditChange(e, item.id)}
                      />
                    ) : (
                      item.quantity
                    )}
                  </td>
                  <td>
                    {editingId === item.id ? (
                      <input
                        type="text"
                        name="unit"
                        value={item.unit}
                        onChange={(e) => handleEditChange(e, item.id)}
                      />
                    ) : (
                      item.unit
                    )}
                  </td>
                  <td>
                    {editingId === item.id ? (
                      <input
                        type="number"
                        name="reorderLevel"
                        value={item.reorderLevel}
                        onChange={(e) => handleEditChange(e, item.id)}
                      />
                    ) : (
                      item.reorderLevel
                    )}
                  </td>
                  <td>
                    <button onClick={() => toggleEdit(item.id)}>
                      {editingId === item.id ? '💾 Save' : '✏️ Edit'}
                    </button>
                    <button onClick={() => handleDelete(item.id)}>🗑️ Delete</button>
                    <button onClick={() => handleUpdateQuantity(item.id, 1)}>➕</button>
                    <button onClick={() => handleUpdateQuantity(item.id, -1)}>➖</button>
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

export default Inventory;
