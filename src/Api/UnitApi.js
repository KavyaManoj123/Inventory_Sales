import axios from 'axios';

const BASE_URL = 'https://salesapi.niveosys.org/api/Units';

// GET all units
export const getUnits = async () => {
  const response = await axios.get(BASE_URL);
  return response.data;
};

// POST a new unit
export const addUnit = async (unit) => {
  const response = await axios.post(BASE_URL, unit);
  return response.data;
};

// Optional: DELETE a unit
export const deleteUnit = async (id) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
};
