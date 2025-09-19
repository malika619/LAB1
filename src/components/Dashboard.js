import React, { useState, useEffect } from 'react';
import '../styles/Dashboard.css';
import { getProducts, getSales, getCustomers, getLowStock, deleteProduct, deleteCustomer } from '../api';

const Dashboard = ({ children }) => {
  const [summaryData, setSummaryData] = useState({
    totalProducts: 0,
    lowStockCount: 0,
    totalSales: 0,
    totalCustomers: 0
  });

  const [products, setProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [sales, setSales] = useState([]);

  useEffect(() => {
    async function loadSummaryData() {
      try {
        const fetchedProducts = await getProducts();
        const fetchedLowStock = await getLowStock();
        const fetchedSales = await getSales();
        const fetchedCustomers = await getCustomers();

        setProducts(fetchedProducts);
        setLowStock(fetchedLowStock);
        setSales(fetchedSales);
        setCustomers(fetchedCustomers);

        const totalSalesAmount = fetchedSales.reduce((sum, sale) => sum + sale.total, 0);

        setSummaryData({
          totalProducts: fetchedProducts.length,
          lowStockCount: fetchedLowStock.length,
          totalSales: totalSalesAmount.toFixed(2),
          totalCustomers: fetchedCustomers.length
        });
      } catch (error) {
        console.error("Error loading dashboard data:", error);
      }
    }

    loadSummaryData();
  }, []);

  // Delete handlers
  const handleDeleteProduct = async (id) => {
    await deleteProduct(id);
    const updatedProducts = products.filter(p => p.id !== id);
    setProducts(updatedProducts);
    setSummaryData(prev => ({ ...prev, totalProducts: updatedProducts.length }));
  };

  const handleDeleteCustomer = async (id) => {
    await deleteCustomer(id);
    const updatedCustomers = customers.filter(c => c.id !== id);
    setCustomers(updatedCustomers);
    setSummaryData(prev => ({ ...prev, totalCustomers: updatedCustomers.length }));
  };

  return (
    <div className="dashboard-container">
      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-icon products-icon">📦</div>
          <div className="card-content">
            <h3>Total Products</h3>
            <div className="card-value">{summaryData.totalProducts}</div>
            {products.length > 0 && (
              <button className="delete-btn" onClick={() => handleDeleteProduct(products[0].id)}>
                🗑️ Delete One
              </button>
            )}
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon low-stock-icon">⚠️</div>
          <div className="card-content">
            <h3>Low Stock Items</h3>
            <div className="card-value">{summaryData.lowStockCount}</div>
            {/*  delete button for low stock items */}
            {lowStock.length > 0 && (
              <button className="delete-btn" onClick={() => handleDeleteProduct(lowStock[0].id)}>
                🗑️ Delete One
              </button>
            )}
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon sales-icon">💰</div>
          <div className="card-content">
            <h3>Total Sales</h3>
            <div className="card-value">{summaryData.totalSales}</div>
            
          </div>
        </div>

        <div className="summary-card">
          <div className="card-icon customers-icon">👥</div>
          <div className="card-content">
            <h3>Total Customers</h3>
            <div className="card-value">{summaryData.totalCustomers}</div>
            {customers.length > 0 && (
              <button className="delete-btn" onClick={() => handleDeleteCustomer(customers[0].id)}>
                🗑️ Delete One
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {children}
      </div>
    </div>
  );
};

export default Dashboard;
