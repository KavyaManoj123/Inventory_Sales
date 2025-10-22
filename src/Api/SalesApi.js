import axios from 'axios';

const BASE_URL = 'https://salesapi.niveosys.org/api/Sales';

// GET all saless
export const getsaless = async () => {
  const response = await axios.get(BASE_URL);
  return response.data;
};

// POST a new sales
export const addsales = async (sales) => {
  const response = await axios.post(BASE_URL, sales);
  return response.data;
};

// Optional: DELETE a sales
export const deletesales = async (id) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
};
