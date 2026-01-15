    import axios from "axios"

const AUTH_BASE_URL = "http://localhost:8083/auth"

export const registerUser = async (data) => {
  const response = await axios.post(`${AUTH_BASE_URL}/register`, data)
  return response.data
}

export const loginUser = async (data) => {
  const response = await axios.post(`${AUTH_BASE_URL}/login`, data)
  return response.data
}
