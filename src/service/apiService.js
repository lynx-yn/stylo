import axiosService from "../api/axiosService";

// PRODUCTS 
export const getAllProductsApi = async () => {
    return await axiosService("GET", "/products", {})
}
export const getProductApi = async (productId) => {
    return await axiosService("GET", `/products/${productId}`, {})
}
// CART
export const addToCartApi = async (item) => {
    return await axiosService("POST", "/cart", item)
}
export const getCartApi = async () => {
    return await axiosService("GET", "/cart", {})
}
export const updateCartApi = async (cartId, item) => {
    return await axiosService("PUT", `/cart/${cartId}`, item)
}
export const deleteCartApi = async (cartId) => {
    return await axiosService("DELETE", `/cart/${cartId}`, {})
}

// WISHLIST
export const addToWishlistApi = async (item) => {
    return await axiosService("POST", "/wishlist", item)
}
export const getWishlistApi = async () => {
    return await axiosService("GET", "/wishlist", {})
}

// remove from wishlist
export const deleteWishlistApi = async (wishId) => {
    return await axiosService("DELETE", `/wishlist/${wishId}`, {})
}

// ORDERS
export const placeOrderApi = async (orderDetails) => {
    return await axiosService("POST", "/orders", orderDetails)
}
export const getAllOrdersApi = async () => {
    return await axiosService("GET", "/orders", {})
}
