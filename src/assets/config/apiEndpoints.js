
const API_BASE_URL = "https://688b65642a52cabb9f51945a.mockapi.io/users";

const apiEndpoints = {
  table: {
    get: `${API_BASE_URL}`,            
    getOne: (id) => `${API_BASE_URL}/${id}`, 
    create: `${API_BASE_URL}`,            
    update: (id) => `${API_BASE_URL}/${id}`, 
    delete: (id) => `${API_BASE_URL}/${id}`, 
  },
}
export default apiEndpoints;