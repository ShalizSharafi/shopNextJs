import api from "../axios";

export async function getCategoryProducts(category) {
       const response =await api.get(`/api/products?category=${category}`)

       return response.data
}