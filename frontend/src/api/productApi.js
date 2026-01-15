import axios from "axios"

const PRODUCT_BASE_URL = "http://localhost:8081/products"

export const getAllProducts = async () => {
  const response = await axios.get(PRODUCT_BASE_URL)
  return response.data
}
