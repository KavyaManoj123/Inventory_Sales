// src/Pages/HomePage.jsx
import React from 'react';
import Sidebar from '../Components/Sidebar';
import './HomePage.css';
import { useProducts } from '../Hooks/Product';
import { useSaless } from '../Hooks/Sales';
import { useUnits } from '../Hooks/Units';
// import { useProducts } from '../Hooks/ProductHooks'; // adjust path if needed
// import { useSaless } from '../Hooks/SalesHooks';
// import { useUnits } from '../Hooks/UnitHooks';

const HomePage = () => {
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: sales, isLoading: salesLoading } = useSaless();
  const { data: units, isLoading: unitsLoading } = useUnits();

  // Calculate total sales amount
//   const totalSales = sales?.reduce((acc, sale) => acc + sale.amount, 0) || 0;

  return (
    <div className="home-container">
      <Sidebar />

      <main className="home-content">
        <header className="home-header">
          <h1>Overview</h1>
          <p>Welcome to your Inventory Dashboard.</p>
        </header>

        <section className="home-stats">
          <div className="stat-card">
            <h3>Total Products</h3>
            <p>{productsLoading ? 'Loading...' : products?.length || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Sales Today</h3>
            <p>{salesLoading ? 'Loading...' : `₹${'1250'}`}</p>
          </div>
          <div className="stat-card">
            <h3>Units in Stock</h3>
            <p>{unitsLoading ? 'Loading...' : units?.length || 0}</p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
