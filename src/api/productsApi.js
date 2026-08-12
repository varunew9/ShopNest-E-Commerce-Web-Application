import axios from "axios";

const API_URL = "https://fakestoreapi.com/products";

async function getProducts() {
  const response = await axios.get(API_URL);

  return response.data;
}

async function getProductsById(id) {
  const response = await axios.get(`${API_URL}/${id}`);

  return response.data;
}

const productApi = {
  getProducts,
  getProductsById,
};

export default productApi;
