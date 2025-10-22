import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { getUnits } from '../Api/UnitApi'; // API for units
import { getProducts } from '../Api/ProductApi'; // API for products
import './ProductPage.css';

const ProductPage = () => {
  // Fetch units for selection
  const { data: unitsList = [], isLoading: unitsLoading } = useQuery({
    queryKey: ['units'],
    queryFn: getUnits,
  });

  // Fetch products to display in table
  const { data: productsList = [], refetch: refetchProducts } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  const [product, setProduct] = useState({
    productName: '',
    productCode: '',
    productDescription: '',
    units: [{ unitId: '', price: '' }],
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleUnitChange = (index, e) => {
    const { name, value } = e.target;
    const newUnits = [...product.units];
    newUnits[index][name] = value;
    setProduct({ ...product, units: newUnits });
  };

  const addUnitRow = () => {
    setProduct({
      ...product,
      units: [...product.units, { unitId: '', price: '' }],
    });
  };

  const removeUnitRow = index => {
    const newUnits = product.units.filter((_, i) => i !== index);
    setProduct({ ...product, units: newUnits });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('https://salesapi.niveosys.org/api/Products', product);
      alert('Product created successfully!');
      setProduct({
        productName: '',
        productCode: '',
        productDescription: '',
        units: [{ unitId: '', price: '' }],
      });
      refetchProducts();
    } catch (error) {
      console.error(error);
      alert('Error creating product');
    }
  };

  return (
    <>
      <div className="product-page">
        <h2>Create Product</h2>
        <form onSubmit={handleSubmit} className="product-form">
          <label>
            Product Name:
            <input
              type="text"
              name="productName"
              value={product.productName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Product Code:
            <input
              type="text"
              name="productCode"
              value={product.productCode}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Product Description:
            <textarea
              name="productDescription"
              value={product.productDescription}
              onChange={handleChange}
              required
            />
          </label>

          <h3>Units</h3>
          {product.units.map((unitRow, index) => (
            <div key={index} className="unit-row">
              <select
                name="unitId"
                value={unitRow.unitId}
                onChange={e => handleUnitChange(index, e)}
                required
              >
                <option value="">Select Unit</option>
                {unitsList.map(unit => (
                  <option key={unit.unitId} value={unit.unitId}>
                    {unit.unitName}
                  </option>
                ))}
              </select>

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={unitRow.price}
                onChange={e => handleUnitChange(index, e)}
                required
              />

              {index > 0 && (
                <button
                  type="button"
                  onClick={() => removeUnitRow(index)}
                  className="remove-btn"
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button type="button" onClick={addUnitRow} className="add-btn">
            Add Unit
          </button>

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>

      <div className="divider">
        <h2>Products List</h2>
        <table className="product-table">
          <thead>
            <tr>
              <th>Code</th>
              <br />
              <th>Name</th>
              <br />
              <th>Description</th>
              <th>Units</th>
            </tr>
          </thead>
          <tbody>
            {productsList.map(product => (
              <tr key={product.productId}>
                <td>{product.productCode}</td>
                <br />
                <td>{product.productName}</td>
                <br />
                <td>{product.productDescription}</td>
                <td>
                  <td>
                    {product.units
                      .map(
                        unit =>
                          `${unit.unit.unitName}`
                      )
                      .join(', ')}
                  </td>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ProductPage;
