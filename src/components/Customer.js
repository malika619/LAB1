import React, { useState } from 'react';
import '../styles/Customer.css';

const Customer = () => {
  const [customers, setCustomers] = useState([]);

  const [newCustomer, setNewCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    joinDate: new Date().toISOString().split('T')[0],
    orders: 0
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCustomer({
      ...newCustomer,
      [name]: value
    });
  };

  const handleEditChange = (e, id) => {
    const { name, value } = e.target;
    setCustomers(customers.map(customer => 
      customer.id === id ? { ...customer, [name]: value } : customer
    ));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const customerWithId = {
      ...newCustomer,
      id: Date.now()
    };
    setCustomers([...customers, customerWithId]);
    setNewCustomer({
      name: '',
      email: '',
      phone: '',
      joinDate: new Date().toISOString().split('T')[0],
      orders: 0
    });
  };

  const handleDelete = (id) => {
    setCustomers(customers.filter(customer => customer.id !== id));
  };

  const toggleEdit = (id) => {
    setEditingId(editingId === id ? null : id);
  };

  const filteredCustomers = customers.filter(customer => 
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm)
  );

  return (
    <div className="customer-container">
      <div className="customer-form">
        <h2>➕ Add New 👥 Customer</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>👤 Name</label>
            <input
              type="text"
              name="name"
              value={newCustomer.name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>📧 Email</label>
            <input
              type="email"
              name="email"
              value={newCustomer.email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>📞 Phone</label>
            <input
              type="tel"
              name="phone"
              value={newCustomer.phone}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>📅 Join Date</label>
            <input
              type="date"
              name="joinDate"
              value={newCustomer.joinDate}
              onChange={handleInputChange}
              required
            />
          </div>
          <button type="submit">✅ Add Customer</button>
        </form>
      </div>

      <div className="customer-list">
        <div className="customer-header">
          <h2>📋 Customer List</h2>
          <div className="search-bar">
            <input
              type="text"
              placeholder="🔍 Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <table>
          <thead>
            <tr>
              <th>🆔 ID</th>
              <th>👤 Name</th>
              <th>📧 Email</th>
              <th>📞 Phone</th>
              <th>📅 Join Date</th>
              <th>🛒 Orders</th>
              <th>⚙️ Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map(customer => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td>
                  {editingId === customer.id ? (
                    <input
                      type="text"
                      name="name"
                      value={customer.name}
                      onChange={(e) => handleEditChange(e, customer.id)}
                    />
                  ) : (
                    customer.name
                  )}
                </td>
                <td>
                  {editingId === customer.id ? (
                    <input
                      type="email"
                      name="email"
                      value={customer.email}
                      onChange={(e) => handleEditChange(e, customer.id)}
                    />
                  ) : (
                    customer.email
                  )}
                </td>
                <td>
                  {editingId === customer.id ? (
                    <input
                      type="tel"
                      name="phone"
                      value={customer.phone}
                      onChange={(e) => handleEditChange(e, customer.id)}
                    />
                  ) : (
                    customer.phone
                  )}
                </td>
                <td>{customer.joinDate}</td>
                <td>{customer.orders}</td>
                <td>
                  <button onClick={() => toggleEdit(customer.id)}>
                    {editingId === customer.id ? '💾 Save' : '✏️ Edit'}
                  </button>
                  <button onClick={() => handleDelete(customer.id)}>🗑️ Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customer;
