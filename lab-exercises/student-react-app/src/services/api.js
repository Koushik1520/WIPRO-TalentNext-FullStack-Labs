const API = 'http://localhost:8080/students'

const handleResponse = async (res) => {
  if (!res.ok) {
    const err = await res.text().catch(() => 'Request failed')
    throw new Error(err || `Error ${res.status}`)
  }
  return res.json()
}

export const studentApi = {
  getAll: async () => handleResponse(fetch(API)),
  getById: async (id) => handleResponse(fetch(`${API}/${id}`)),
  create: async (data) =>
    handleResponse(
      fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    ),
  update: async (id, data) =>
    handleResponse(
      fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    ),
  delete: async (id) => handleResponse(fetch(`${API}/${id}`, { method: 'DELETE' })),
  search: async (q) => handleResponse(fetch(`${API}/name/${encodeURIComponent(q)}`)),
  byDepartment: async (dept) => handleResponse(fetch(`${API}/department/${encodeURIComponent(dept)}`)),
  byMarks: async (marks) => handleResponse(fetch(`${API}/marks/${marks}`)),
  page: async (page, size) =>
    handleResponse(fetch(`${API}/page?page=${page}&size=${size}`)),
  sortByName: async () => handleResponse(fetch(`${API}/sort/name`)),
  sortByMarks: async () => handleResponse(fetch(`${API}/sort/marks`)),
}
