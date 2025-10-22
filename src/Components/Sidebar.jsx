// src/Components/Sidebar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>Inventory</h2>
      <nav>
        <ul>
          <li>
            <Link to="/">Overview</Link>
          </li>
           <li>
            <Link to="/SalesPage">Sales</Link>
          </li>
          <li>
            <Link to="/ProductPage">Products</Link>
          </li>
          <li>
            <Link to="/UnitPage">Units</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
