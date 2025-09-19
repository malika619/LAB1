import React, { useEffect, useState } from "react";
import "./App.css";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getLowStock,
  getTransactions,
} from "./api";

// Import components
import Dashboard from "./components/Dashboard";
import Sidebar from "./components/Sidebar";
import Sales from "./components/Sales";
import Inventory from "./components/Inventory";
import Customer from "./components/Customer";
import Reporting from "./components/Reporting";

// Import CSS files
import "./styles/Sidebar.css";
import "./styles/Dashboard.css";
import "./styles/Sales.css";
import "./styles/Inventory.css";
import "./styles/Customer.css";
import "./styles/Reporting.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [low, setLow] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState("dashboard"); // Track navigation

  async function load() {
    setProducts(await getProducts());
    setLow(await getLowStock());
    setTransactions(await getTransactions());
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(data) {
    const res = await createProduct(data);
    setProducts((prev) => [res, ...prev]);
    setLow(await getLowStock());
  }

  async function handleDelete(id) {
    await deleteProduct(id);
    setProducts((p) => p.filter((x) => x.id !== id));
    setLow(await getLowStock());
  }

  async function handleUpdate(data) {
    if (data.id) {
      const updated = await updateProduct(data.id, data);
      setProducts((p) => p.map((x) => (x.id === updated.id ? updated : x)));
    }
    setLow(await getLowStock());
    setTransactions(await getTransactions());
  }

  return (
    <div className="layout">
      <Sidebar onNavigate={setPage} />

      <div className="content">
        <h1>Inventory System — {page.charAt(0).toUpperCase() + page.slice(1)}</h1>

        {page === "dashboard" && (
          <Dashboard>
            <div className="left">
              <h2>Add Product</h2>
              
            </div>
          
          </Dashboard>
        )}

  

        {page === "sales" && <Sales />}
        {page === "inventory" && <Inventory products={products} onUpdate={handleUpdate} />}
        {page === "customers" && <Customer />}
        {page === "reports" && <Reporting />}
      </div>
    </div>
  );
}
