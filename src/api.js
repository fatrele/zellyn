const API = import.meta.env.DEV ? 'http://localhost:3001/api' : '/api';

function getToken() {
  return localStorage.getItem('zellyn_token');
}

function headers(withAuth = true) {
  const h = { 'Content-Type': 'application/json' };
  if (withAuth) {
    const token = getToken();
    if (token) h['Authorization'] = `Bearer ${token}`;
  }
  return h;
}

async function request(url, options = {}) {
  const res = await fetch(`${API}${url}`, { headers: headers(options.auth !== false), ...options });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Terjadi kesalahan');
  return data;
}

// Auth
export const api = {
  // Auth
  login: (email, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (data) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  getMe: () => request('/auth/me'),

  // Products
  getProducts: (params = '') => request(`/products${params ? '?' + params : ''}`, { auth: false }),
  getProduct: (id) => request(`/products/${id}`, { auth: false }),
  createProduct: (data) => request('/products', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id, data) => request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE' }),
  addReview: (id, data) => request(`/products/${id}/reviews`, { method: 'POST', body: JSON.stringify(data) }),
  getCategories: () => request('/products/meta/categories', { auth: false }),

  // Cart
  getCart: () => request('/cart'),
  addToCart: (product_id, qty) => request('/cart', { method: 'POST', body: JSON.stringify({ product_id, qty }) }),
  updateCartItem: (id, qty) => request(`/cart/${id}`, { method: 'PUT', body: JSON.stringify({ qty }) }),
  removeCartItem: (id) => request(`/cart/${id}`, { method: 'DELETE' }),
  clearCart: () => request('/cart', { method: 'DELETE' }),

  // Orders
  createOrder: (data) => request('/orders', { method: 'POST', body: JSON.stringify(data) }),
  getOrders: (status) => request(`/orders${status ? '?status=' + status : ''}`),
  getOrder: (id) => request(`/orders/${id}`),

  // Wishlist
  getWishlist: () => request('/wishlist'),
  toggleWishlist: (product_id) => request('/wishlist/toggle', { method: 'POST', body: JSON.stringify({ product_id }) }),

  // Seller
  registerSeller: (data) => request('/sellers/register', { method: 'POST', body: JSON.stringify(data) }),
  getSellerProfile: () => request('/sellers/profile'),
  getSellerProducts: () => request('/sellers/products'),
  getSellerOrders: () => request('/sellers/orders'),
  shipOrder: (id, tracking) => request(`/sellers/orders/${id}/ship`, { method: 'PUT', body: JSON.stringify({ tracking_number: tracking }) }),
  getSellerFinance: () => request('/sellers/finance'),
  uploadDocument: (formData) => fetch(`${API}/sellers/documents`, { method: 'POST', headers: { 'Authorization': `Bearer ${getToken()}` }, body: formData }),

  // Admin
  getAdminStats: () => request('/admin/stats'),
  getVerificationQueue: (status) => request(`/admin/verification${status ? '?status=' + status : ''}`),
  approveSeller: (id, notes) => request(`/admin/verification/${id}/approve`, { method: 'PUT', body: JSON.stringify({ notes }) }),
  rejectSeller: (id, notes) => request(`/admin/verification/${id}/reject`, { method: 'PUT', body: JSON.stringify({ notes }) }),
  needInfoSeller: (id, notes) => request(`/admin/verification/${id}/need-info`, { method: 'PUT', body: JSON.stringify({ notes }) }),
  approveProduct: (id) => request(`/admin/products/${id}/approve`, { method: 'PUT' }),
  rejectProduct: (id) => request(`/admin/products/${id}/reject`, { method: 'PUT' }),
  getUsers: (role, q) => request(`/admin/users?${role ? 'role=' + role : ''}${q ? '&q=' + q : ''}`),
  toggleBanUser: (id) => request(`/admin/users/${id}/toggle-ban`, { method: 'PUT' }),
};

export function saveAuth(token, user) {
  localStorage.setItem('zellyn_token', token);
  localStorage.setItem('zellyn_user', JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem('zellyn_token');
  localStorage.removeItem('zellyn_user');
}

export function getSavedUser() {
  const u = localStorage.getItem('zellyn_user');
  return u ? JSON.parse(u) : null;
}

export function formatPrice(price) {
  return 'Rp ' + Number(price).toLocaleString('id-ID');
}
