import axios from 'axios';

const BASE_URL = 'https://salesapi.niveosys.org/api/Products';

// GET all Products
export const getProducts = async () => {
  const response = await axios.get(BASE_URL);
  return response.data;
};

// POST a new Product
export const addProduct = async (Product) => {
  const response = await axios.post(BASE_URL, Product);
  return response.data;
};

// Optional: DELETE a Product
export const deleteProduct = async (id) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
};
