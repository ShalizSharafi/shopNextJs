import api from "../axios";

export async function getCategoryProducts(category, page = 1, limit = 9) {
       const response =await api.get(`/api/products?category=${category}&page=${page}&limit=${limit}`)

       return response.data
}