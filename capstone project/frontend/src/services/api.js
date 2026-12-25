const API = 'http://localhost:8080'
const headers = () => ({ 'Content-Type': 'application/json' })
export const api = {
  authRegister: (d) => fetch(`${API}/api/auth/register`, { method: 'POST', headers: headers(), body: JSON.stringify(d) }).then(r => r.json()),
  authLogin: (d) => fetch(`${API}/api/auth/login`, { method: 'POST', headers: headers(), body: JSON.stringify(d) }).then(r => r.json()),
  properties: () => fetch(`${API}/api/properties`).then(r => r.json()),
  property: (id) => fetch(`${API}/api/properties/${id}`).then(r => r.json()),
  search: (params) => {
    const qs = new URLSearchParams(params).toString()
    return fetch(`${API}/api/properties/search?${qs}`).then(r => r.json())
  },
  featured: () => fetch(`${API}/api/properties/featured`).then(r => r.json()),
  createEnquiry: (d) => fetch(`${API}/api/enquiries`, { method: 'POST', headers: headers(), body: JSON.stringify(d) }).then(r => r.json()),
  listEnquiries: () => fetch(`${API}/api/enquiries`).then(r => r.json()),
  bookVisit: (d) => fetch(`${API}/api/visits`, { method: 'POST', headers: headers(), body: JSON.stringify(d) }).then(r => r.json()),
  listVisits: () => fetch(`${API}/api/visits`).then(r => r.json()),
}
