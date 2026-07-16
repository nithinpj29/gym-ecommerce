
import axios from "axios";
const BASE_URL = "http://localhost:5000";


export const fetchProductById = async (id) => {
  const response = await axios.get(`${BASE_URL}/products/${id}`);
  return response.data;
};

export default BASE_URL;