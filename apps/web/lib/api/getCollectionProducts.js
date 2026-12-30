import api from "../axios";

export async function getCollectionProducts(page = 1, limit = 9) {
       const response = await api.get(`/api/collections?page=${page}&limit=${limit}`)
       return response.data
}