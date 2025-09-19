import React, { useState } from 'react';
import '../styles/Reporting.css';

const Reporting = () => {
  const [reportType, setReportType] = useState('sales');
  const [dateRange, setDateRange] = useState({
    start: '',
    end: ''
  });

  // Start with empty data
  const salesData = [];
  const inventoryData = [];
  const customerData = [];

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setDateRange({
      ...dateRange,
      [name]: value
    });
  };

  // Totals will now handle empty arrays safely
  const totalSales = salesData.reduce((sum, day) => sum + day.total, 0);
  const totalItems = salesData.reduce((sum, day) => sum + day.items, 0);
  const totalConsumed = inventoryData.reduce((sum, item) => sum + item.consumed, 0);
  const totalSpent = customerData.reduce((sum, customer) => sum + customer.spent, 0);
  const totalVisits = customerData.reduce((sum, customer) => sum + customer.visits, 0);

  return (
    <div className="reporting-container">
      <div className="report-controls">
        <div className="report-type">
          <h2>📊 Report Type</h2>
          <div className="button-group">
            <button
              className={reportType === 'sales' ? 'active' : ''}
              onClick={() => setReportType('sales')}
            >
              💰 Sales Report
            </button>
            <button
              className={reportType === 'inventory' ? 'active' : ''}
              onClick={() => setReportType('inventory')}
            >
              📦 Inventory Report
            </button>
            <button
              className={reportType === 'customer' ? 'active' : ''}
              onClick={() => setReportType('customer')}
            >
              🧑‍🤝‍🧑 Customer Report
            </button>
          </div>
        </div>

        <div className="date-range">
          <h2>📅 Date Range</h2>
          <div className="date-inputs">
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                name="start"
                value={dateRange.start}
                onChange={handleDateChange}
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                name="end"
                value={dateRange.end}
                onChange={handleDateChange}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="report-content">
        {reportType === 'sales' && (
          <div className="sales-report">
            <h2>💰 Sales Report ({dateRange.start} to {dateRange.end})</h2>

            <div className="summary-cards">
              <div className="summary-card">
                <h3>Total Sales 💵</h3>
                <p className="amount">${totalSales.toFixed(2)}</p>
              </div>
              <div className="summary-card">
                <h3>Items Sold 📦</h3>
                <p className="amount">{totalItems}</p>
              </div>
              <div className="summary-card">
                <h3>Average Sale 🧾</h3>
                <p className="amount">{salesData.length ? (totalSales / salesData.length).toFixed(2) : 0}</p>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>📅 Date</th>
                  <th>📦 Items Sold</th>
                  <th>💵 Total Sales</th>
                </tr>
              </thead>
              <tbody>
                {salesData.length === 0 ? (
                  <tr>
                    <td colSpan="3" style={{ textAlign: 'center' }}>No sales data</td>
                  </tr>
                ) : (
                  salesData.map((day, index) => (
                    <tr key={index}>
                      <td>{day.date}</td>
                      <td>{day.items}</td>
                      <td>R{day.total.toFixed(2)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {reportType === 'inventory' && (
          <div className="inventory-report">
            <h2>📦 Inventory Usage Report ({dateRange.start} to {dateRange.end})</h2>

            <div className="summary-cards">
              <div className="summary-card">
                <h3>Total Items Used 📉</h3>
                <p className="amount">{totalConsumed}</p>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>📦 Item</th>
                  <th>🔼 Starting Quantity</th>
                  <th>🔽 Ending Quantity</th>
                  <th>📉 Used</th>
                </tr>
              </thead>
              <tbody>
                {inventoryData.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center' }}>No inventory data</td>
                  </tr>
                ) : (
                  inventoryData.map((item, index) => (
                    <tr key={index}>
                      <td>{item.item}</td>
                      <td>{item.startQty}</td>
                      <td>{item.endQty}</td>
                      <td>{item.consumed}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {reportType === 'customer' && (
          <div className="customer-report">
            <h2>🧑‍🤝‍🧑 Customer Activity Report ({dateRange.start} to {dateRange.end})</h2>

            <div className="summary-cards">
              <div className="summary-card">
                <h3>Total Revenue 💵</h3>
                <p className="amount">R{totalSpent.toFixed(2)}</p>
              </div>
              <div className="summary-card">
                <h3>Total Visits 🧭</h3>
                <p className="amount">{totalVisits}</p>
              </div>
              <div className="summary-card">
                <h3>Average Spend 🧾</h3>
                <p className="amount">{totalVisits ? (totalSpent / totalVisits).toFixed(2) : 0}</p>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>🧑 Customer</th>
                  <th>🧭 Visits</th>
                  <th>💵 Total Spent</th>
                  <th>🧾 Average Spend</th>
                </tr>
              </thead>
              <tbody>
                {customerData.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center' }}>No customer data</td>
                  </tr>
                ) : (
                  customerData.map((customer, index) => (
                    <tr key={index}>
                      <td>{customer.customer}</td>
                      <td>{customer.visits}</td>
                      <td>R{customer.spent.toFixed(2)}</td>
                      <td>R{(customer.spent / customer.visits).toFixed(2)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reporting;
