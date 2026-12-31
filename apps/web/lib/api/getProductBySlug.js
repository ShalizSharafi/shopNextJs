import api from "../axios";

export async function getProductBySlug(slug) {
       const response =await api.get(`/api/products/${slug}`)
       return response.data
}