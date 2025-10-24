const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

export interface Product {
  _id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  collection: string
  type: "stitched" | "unstitched"
  inStock: boolean
  createdAt: string
}

export interface Collection {
  _id: string
  name: string
  description: string
  image: string
  type: string
  productCount: number
}

export interface Order {
  _id: string
  customerName: string
  email: string
  phone: string
  address: string
  items: Array<{ productId: string; quantity: number; price: number }>
  totalAmount: number
  status: "pending" | "processing" | "shipped" | "delivered"
  createdAt: string
}

export interface ContactMessage {
  _id: string
  name: string
  email: string
  phone: string
  message: string
  createdAt: string
}

// Products API
export async function getProducts(filters?: { collection?: string; type?: string }) {
  try {
    const params = new URLSearchParams()
    if (filters?.collection) params.append("collection", filters.collection)
    if (filters?.type) params.append("type", filters.type)

    const response = await fetch(`${API_BASE_URL}/products?${params}`)
    if (!response.ok) throw new Error("Failed to fetch products")
    return await response.json()
  } catch (error) {
    console.error("Error fetching products:", error)
    throw error
  }
}

export async function getProductById(id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`)
    if (!response.ok) throw new Error("Failed to fetch product")
    return await response.json()
  } catch (error) {
    console.error("Error fetching product:", error)
    throw error
  }
}

export async function createProduct(data: Partial<Product>, token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("Failed to create product")
    return await response.json()
  } catch (error) {
    console.error("Error creating product:", error)
    throw error
  }
}

export async function updateProduct(id: string, data: Partial<Product>, token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("Failed to update product")
    return await response.json()
  } catch (error) {
    console.error("Error updating product:", error)
    throw error
  }
}

export async function deleteProduct(id: string, token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    if (!response.ok) throw new Error("Failed to delete product")
    return await response.json()
  } catch (error) {
    console.error("Error deleting product:", error)
    throw error
  }
}

// Collections API
export async function getCollections() {
  try {
    const response = await fetch(`${API_BASE_URL}/collections`)
    if (!response.ok) throw new Error("Failed to fetch collections")
    return await response.json()
  } catch (error) {
    console.error("Error fetching collections:", error)
    throw error
  }
}

export async function getCollectionById(id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/collections/${id}`)
    if (!response.ok) throw new Error("Failed to fetch collection")
    return await response.json()
  } catch (error) {
    console.error("Error fetching collection:", error)
    throw error
  }
}

// Orders API
export async function createOrder(data: Partial<Order>) {
  try {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("Failed to create order")
    return await response.json()
  } catch (error) {
    console.error("Error creating order:", error)
    throw error
  }
}

export async function getOrders(token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    if (!response.ok) throw new Error("Failed to fetch orders")
    return await response.json()
  } catch (error) {
    console.error("Error fetching orders:", error)
    throw error
  }
}

export async function updateOrderStatus(id: string, status: string, token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    })
    if (!response.ok) throw new Error("Failed to update order")
    return await response.json()
  } catch (error) {
    console.error("Error updating order:", error)
    throw error
  }
}

// Contact API
export async function submitContactForm(data: Partial<ContactMessage>) {
  try {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("Failed to submit contact form")
    return await response.json()
  } catch (error) {
    console.error("Error submitting contact form:", error)
    throw error
  }
}

export async function getContactMessages(token: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    if (!response.ok) throw new Error("Failed to fetch messages")
    return await response.json()
  } catch (error) {
    console.error("Error fetching messages:", error)
    throw error
  }
}

// Admin Auth API
export async function adminLogin(email: string, password: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })
    if (!response.ok) throw new Error("Failed to login")
    return await response.json()
  } catch (error) {
    console.error("Error logging in:", error)
    throw error
  }
}
