import api from "../axios";

export async function getCategoryProducts(params) {
       const response = api.get(`/api/products?category=${category}`)

       return response.data
}