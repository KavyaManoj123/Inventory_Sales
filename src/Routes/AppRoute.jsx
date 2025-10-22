import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductPage from '../Pages/ProductPage';
import HomePage from '../Pages/HomePage';
import SalesPage from '../Pages/SalesPage';
import UnitPage from '../Pages/UnitPage';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ProductPage" element={<ProductPage />} />
        <Route path="/SalesPage" element={<SalesPage />} />
        <Route path="/UnitPage" element={<UnitPage />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
