import api from "../axios";

export async function getCollectionProducts() {
       const response = await api.get('/api/collections')
       return response.data
}