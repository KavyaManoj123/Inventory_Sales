import React, { useState, useEffect } from 'react';
import './SalesPage.css';
import { useProducts } from '../Hooks/Product';
import { useaddsales } from '../Hooks/Sales';

const SalesPage = () => {
  const { data: products = [], isLoading } = useProducts();
  const addSalesMutation = useaddsales();

  // Current form states
  const [currentProduct, setCurrentProduct] = useState(null);
  const [currentUnit, setCurrentUnit] = useState(null);
  const [currentQuantity, setCurrentQuantity] = useState('');
  const [currentPrice, setCurrentPrice] = useState('');
  const [currentTax, setCurrentTax] = useState('');

  const [saleItems, setSaleItems] = useState([]);

  useEffect(() => {
    if (currentProduct) setCurrentUnit(null);
  }, [currentProduct]);

  const addItemToSale = () => {
    if (!currentProduct || !currentUnit || !currentQuantity || !currentPrice || !currentTax) {
      alert('Please fill all fields for the product.');
      return;
    }

    setSaleItems(prev => [
      ...prev,
      {
        productId: currentProduct.productId,
        productName: currentProduct.productName,
        productUnitId: currentUnit.productUnitId,
        unitName: currentUnit.unit.unitName,
        quantity: parseFloat(currentQuantity),
        price: parseFloat(currentPrice),
        taxPercentage: parseFloat(currentTax),
      },
    ]);

    // Reset current fields
    setCurrentProduct(null);
    setCurrentUnit(null);
    setCurrentQuantity('');
    setCurrentPrice('');
    setCurrentTax('');
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (saleItems.length === 0) {
      alert('Add at least one product to the sale.');
      return;
    }

    const payload = {
      request: saleItems.map(item => ({
        productId: item.productId,
        saleUnits: [{ productUnitId: item.productUnitId, quantity: item.quantity }],
        price: item.price,
        taxPercentage: item.taxPercentage,
      })),
    };

    addSalesMutation.mutate(payload);
    setSaleItems([]);
  };

  if (isLoading) return <p>Loading products...</p>;

  return (
    <div className="sales-container">
      <h2>New Sale</h2>

      <div className="sales-form">
        {/* Product */}
        <div className="form-group">
          <label>Product:</label>
          <select
            value={currentProduct?.productId || ''}
            onChange={e => {
              const product = products.find(p => p.productId === parseInt(e.target.value));
              setCurrentProduct(product);
            }}
          >
            <option value="">Select Product</option>
            {products.map(p => (
              <option key={p.productId} value={p.productId}>
                {p.productName}
              </option>
            ))}
          </select>
        </div>

        {/* Unit */}
        <div className="form-group">
          <label>Unit:</label>
          <select
            value={currentUnit?.productUnitId || ''}
            onChange={e => {
              const unit = currentProduct?.units.find(u => u.productUnitId === parseInt(e.target.value));
              setCurrentUnit(unit);
            }}
            disabled={!currentProduct}
          >
            <option value="">Select Unit</option>
            {currentProduct?.units.map(u => (
              <option key={u.productUnitId} value={u.productUnitId}>
                {u.unit.unitName} ({u.unit.unitAbbreviation})
              </option>
            ))}
          </select>
        </div>

        {/* Quantity */}
        <div className="form-group">
          <label>Quantity:</label>
          <input
            type="number"
            value={currentQuantity}
            onChange={e => setCurrentQuantity(e.target.value)}
            placeholder="Enter quantity"
          />
        </div>

        {/* Price */}
        <div className="form-group">
          <label>Price:</label>
          <input
            type="number"
            value={currentPrice}
            onChange={e => setCurrentPrice(e.target.value)}
            placeholder="Enter price"
          />
        </div>

        {/* Tax */}
        <div className="form-group">
          <label>Tax %:</label>
          <input
            type="number"
            value={currentTax}
            onChange={e => setCurrentTax(e.target.value)}
            placeholder="Enter tax percentage"
          />
        </div>

        {/* Add Product Button */}
        <div className="button-wrapper">
          <button type="button" onClick={addItemToSale}>
            Add Product
          </button>
        </div>
      </div>

      {/* Table of added products */}
      {saleItems.length > 0 && (
        <table className="sales-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Unit</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Tax %</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {saleItems.map((item, idx) => (
              <tr key={idx}>
                <td>{item.productName}</td>
                <td>{item.unitName}</td>
                <td>{item.quantity}</td>
                <td>{item.price}</td>
                <td>{item.taxPercentage}</td>
                <td>
                  <button onClick={() => setSaleItems(saleItems.filter((_, i) => i !== idx))}>X</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button className="submit-sale-btn" onClick={handleSubmit}>
        Submit Sale
      </button>
    </div>
  );
};

export default SalesPage;
