import api from "../axios"

export async function searchProducts(query) {
       //api.get() Makes a GET request to your existing endpoint.
       const respons = await api.get('/api/search',{
              params:{
                     q : query,
              }, //gets query from the url. if the user search for glazing, then the query=glazing. then inside prarams we have q which is query, so we get the query
       })

       return respons.data
}
//We return only the product results, not the entire Axios response object.
// That means whenever we call searchProducts('glazing'), we get the array of matching products directly.