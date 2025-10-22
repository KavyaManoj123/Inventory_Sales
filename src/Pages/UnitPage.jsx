import React, { useState } from 'react';
import { useUnits, useAddUnit, useDeleteUnit } from '../Hooks/Units';
import './UnitPage.css';

const UnitPage = () => {
  const [formData, setFormData] = useState({ unitName: '', unitAbbreviation: '' });

  const { data: units = [], isLoading, isError } = useUnits();
  const addUnitMutation = useAddUnit();
  const deleteUnitMutation = useDeleteUnit();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.unitName.trim()) return;

    addUnitMutation.mutate({
      unitId: 0,
      unitName: formData.unitName,
      unitAbbreviation: formData.unitAbbreviation,
      productUnits: [],
    });
    setFormData({ unitName: '', unitAbbreviation: '' });
  };

  const handleDelete = (id) => {
    deleteUnitMutation.mutate(id);
  };

  if (isLoading) return <p>Loading units...</p>;
  if (isError) return <p>Error fetching units!</p>;

  return (
    <div className="unit-container">
      <h2>Manage Units</h2>

      <form onSubmit={handleSubmit} className="unit-form">
        <input
          type="text"
          name="unitName"
          placeholder="Unit Name"
          value={formData.unitName}
          onChange={handleChange}
          className="unit-input"
        />
        <input
          type="text"
          name="unitAbbreviation"
          placeholder="Abbreviation"
          value={formData.unitAbbreviation}
          onChange={handleChange}
          className="unit-input"
        />
        <button type="submit" className="unit-button">
          {addUnitMutation.isLoading ? 'Adding...' : 'Add Unit'}
        </button>
      </form>

      <div className="unit-list-container">
        <h3>Unit List</h3>
        {units.length === 0 ? (
          <p>No units found.</p>
        ) : (
          <table className="unit-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Abbreviation</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {units.map((unit) => (
                <tr key={unit.unitId}>
                  <td>{unit.unitName}</td>
                  <td>{unit.unitAbbreviation}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(unit.unitId)}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UnitPage;
