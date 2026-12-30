import api from "../axios";

export async function getCollectionProducts(slug, page = 1, limit = 9) {
  const response = await api.get(
    `/api/collections?slug=${slug}&page=${page}&limit=${limit}`
  );

  return response.data;
}