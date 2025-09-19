// Mock database using localStorage
const DB_KEYS = {
  PRODUCTS: 'inventory_products',
  SALES: 'inventory_sales',
  CUSTOMERS: 'inventory_customers',
  TRANSACTIONS: 'inventory_transactions'
};

// Initialize database if it doesn't exist
function initializeDB() {
  if (!localStorage.getItem(DB_KEYS.PRODUCTS)) {
    localStorage.setItem(DB_KEYS.PRODUCTS, JSON.stringify([
      { id: 1, name: 'Coffee', category: 'Beverages', price: 3.99, quantity: 50, reorderLevel: 10 },
      { id: 2, name: 'Tea', category: 'Beverages', price: 2.99, quantity: 40, reorderLevel: 8 },
      { id: 3, name: 'Sandwich', category: 'Food', price: 5.99, quantity: 20, reorderLevel: 5 }
    ]));
  }
  
  if (!localStorage.getItem(DB_KEYS.SALES)) {
    localStorage.setItem(DB_KEYS.SALES, JSON.stringify([
      { id: 1, product: 'Coffee', quantity: 3, price: 3.99, total: 11.97, date: '2023-09-05' },
      { id: 2, product: 'Sandwich', quantity: 2, price: 5.99, total: 11.98, date: '2023-09-05' }
    ]));
  }
  
  if (!localStorage.getItem(DB_KEYS.CUSTOMERS)) {
    localStorage.setItem(DB_KEYS.CUSTOMERS, JSON.stringify([
      { id: 1, name: 'John Doe', email: 'john@example.com', phone: '555-1234', joinDate: '2023-01-15', orders: 12 },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '555-5678', joinDate: '2023-02-20', orders: 8 }
    ]));
  }
  
  if (!localStorage.getItem(DB_KEYS.TRANSACTIONS)) {
    localStorage.setItem(DB_KEYS.TRANSACTIONS, JSON.stringify([
      { id: 1, type: 'sale', product: 'Coffee', quantity: 3, date: '2023-09-05' },
      { id: 2, type: 'restock', product: 'Tea', quantity: 10, date: '2023-09-04' }
    ]));
  }
}

// Initialize database on load
initializeDB();

// Products API
export async function getProducts() {
  return JSON.parse(localStorage.getItem(DB_KEYS.PRODUCTS) || '[]');
}

export async function createProduct(product) {
  const products = await getProducts();
  const newProduct = {
    ...product,
    id: Date.now()
  };
  
  products.unshift(newProduct);
  localStorage.setItem(DB_KEYS.PRODUCTS, JSON.stringify(products));
  
  // Add transaction
  const transactions = await getTransactions();
  transactions.unshift({
    id: Date.now(),
    type: 'add',
    product: newProduct.name,
    quantity: newProduct.quantity,
    date: new Date().toISOString().split('T')[0]
  });
  localStorage.setItem(DB_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  
  return newProduct;
}

export async function updateProduct(id, updatedProduct) {
  const products = await getProducts();
  const index = products.findIndex(p => p.id === id);
  
  if (index !== -1) {
    const oldProduct = products[index];
    products[index] = { ...oldProduct, ...updatedProduct };
    localStorage.setItem(DB_KEYS.PRODUCTS, JSON.stringify(products));
    
    // Add transaction if quantity changed
    if (oldProduct.quantity !== updatedProduct.quantity) {
      const transactions = await getTransactions();
      transactions.unshift({
        id: Date.now(),
        type: oldProduct.quantity < updatedProduct.quantity ? 'restock' : 'remove',
        product: oldProduct.name,
        quantity: Math.abs(oldProduct.quantity - updatedProduct.quantity),
        date: new Date().toISOString().split('T')[0]
      });
      localStorage.setItem(DB_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    }
    
    return products[index];
  }
  
  return null;
}

export async function deleteProduct(id) {
  const products = await getProducts();
  const index = products.findIndex(p => p.id === id);
  
  if (index !== -1) {
    const deletedProduct = products[index];
    products.splice(index, 1);
    localStorage.setItem(DB_KEYS.PRODUCTS, JSON.stringify(products));
    
    // Add transaction
    const transactions = await getTransactions();
    transactions.unshift({
      id: Date.now(),
      type: 'delete',
      product: deletedProduct.name,
      quantity: deletedProduct.quantity,
      date: new Date().toISOString().split('T')[0]
    });
    localStorage.setItem(DB_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    
    return true;
  }
  
  return false;
}

export async function getLowStock() {
  const products = await getProducts();
  return products.filter(p => p.quantity <= p.reorderLevel);
}

// Sales API
export async function getSales() {
  return JSON.parse(localStorage.getItem(DB_KEYS.SALES) || '[]');
}

export async function createSale(sale) {
  const sales = await getSales();
  const newSale = {
    ...sale,
    id: Date.now(),
    total: sale.quantity * sale.price
  };
  
  sales.unshift(newSale);
  localStorage.setItem(DB_KEYS.SALES, JSON.stringify(sales));
  
  // Update product quantity
  const products = await getProducts();
  const productIndex = products.findIndex(p => p.name === sale.product);
  
  if (productIndex !== -1) {
    products[productIndex].quantity -= sale.quantity;
    localStorage.setItem(DB_KEYS.PRODUCTS, JSON.stringify(products));
    
    // Add transaction
    const transactions = await getTransactions();
    transactions.unshift({
      id: Date.now(),
      type: 'sale',
      product: sale.product,
      quantity: sale.quantity,
      date: new Date().toISOString().split('T')[0]
    });
    localStorage.setItem(DB_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  }
  
  return newSale;
}

// Customers API
export async function getCustomers() {
  return JSON.parse(localStorage.getItem(DB_KEYS.CUSTOMERS) || '[]');
}

export async function createCustomer(customer) {
  const customers = await getCustomers();
  const newCustomer = {
    ...customer,
    id: Date.now()
  };
  
  customers.unshift(newCustomer);
  localStorage.setItem(DB_KEYS.CUSTOMERS, JSON.stringify(customers));
  
  return newCustomer;
}

export async function updateCustomer(id, updatedCustomer) {
  const customers = await getCustomers();
  const index = customers.findIndex(c => c.id === id);
  
  if (index !== -1) {
    customers[index] = { ...customers[index], ...updatedCustomer };
    localStorage.setItem(DB_KEYS.CUSTOMERS, JSON.stringify(customers));
    return customers[index];
  }
  
  return null;
}

export async function deleteCustomer(id) {
  const customers = await getCustomers();
  const index = customers.findIndex(c => c.id === id);
  
  if (index !== -1) {
    customers.splice(index, 1);
    localStorage.setItem(DB_KEYS.CUSTOMERS, JSON.stringify(customers));
    return true;
  }
  
  return false;
}

// Transactions API
export async function getTransactions() {
  return JSON.parse(localStorage.getItem(DB_KEYS.TRANSACTIONS) || '[]');
}

// Reports API
export async function getSalesReport(startDate, endDate) {
  const sales = await getSales();
  return sales.filter(sale => {
    const saleDate = new Date(sale.date);
    return saleDate >= new Date(startDate) && saleDate <= new Date(endDate);
  });
}

export async function getInventoryReport() {
  return await getProducts();
}

export async function getCustomerReport() {
  return await getCustomers();
}