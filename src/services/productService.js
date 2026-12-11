
import api from "./api";

// Get all camera products
export const fetchProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

// Get single camera product
export const fetchProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

// Update camera stock after purchase
export const updateProductStock = async (id, quantity) => {
  const response = await api.get(`/products/${id}`);

  const product = response.data;

  if (product.stock < quantity) {
    throw new Error(`Only ${product.stock} items available for ${product.name}`);
  }

  const updatedProduct = await api.patch(`/products/${id}`, {
    stock: product.stock - quantity,
  });

  return updatedProduct.data;
};
