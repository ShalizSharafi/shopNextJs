import axios from 'axios'

const api = axios.create({
       baseURL: '/'
})

export default api



// - axios.create() creates a reusable Axios instance.
// - baseURL establishes the base URL for our requests.
// - We export api so other files can use this configured instance.