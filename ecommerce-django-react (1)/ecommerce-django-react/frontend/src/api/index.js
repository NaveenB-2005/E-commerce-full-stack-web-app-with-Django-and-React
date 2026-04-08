import api from './axios';

// Auth
export const register = (data) => api.post('/auth/register/', data);
export const login = (data) => api.post('/auth/login/', data);
export const getProfile = () => api.get('/auth/profile/');
export const updateProfile = (data) => api.patch('/auth/profile/', data);

// Products
export const getProducts = (params) => api.get('/products/', { params });
export const getProduct = (id) => api.get(`/products/${id}/`);
export const getCategories = () => api.get('/products/categories/');
export const createProduct = (data) => api.post('/products/', data);
export const updateProduct = (id, data) => api.patch(`/products/${id}/`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}/`);

// Cart
export const getCart = () => api.get('/cart/');
export const addToCart = (product_id, quantity = 1) => api.post('/cart/add/', { product_id, quantity });
export const updateCartItem = (id, quantity) => api.put(`/cart/item/${id}/`, { quantity });
export const removeCartItem = (id) => api.delete(`/cart/item/${id}/`);
export const clearCart = () => api.delete('/cart/');

// Orders
export const checkout = (data) => api.post('/orders/checkout/', data);
export const getOrders = () => api.get('/orders/');
export const getOrder = (id) => api.get(`/orders/${id}/`);
