"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { dummyProducts } from "@/lib/dummy-data"
import { useCart } from "@/context/cart-context"
import { Heart, Share2 } from "lucide-react"
import { useState } from "react"
import { motion } from "framer-motion"
import { useParams } from "next/navigation"

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string
  const product = dummyProducts.find((p) => p._id === productId)
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-serif font-bold">Product not found</h1>
        </div>
        <Footer />
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
    })
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-secondary/20 rounded-lg overflow-hidden aspect-square"
          >
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
          </motion.div>

          {/* Product Details */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-4">
              <span className="text-sm font-semibold text-primary">
                {product.type === "stitched" ? "Stitched" : "Unstitched"}
              </span>
            </div>

            <h1 className="text-4xl font-serif font-bold mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-primary mb-6">Rs. {product.price.toLocaleString()}</p>

            <p className="text-muted-foreground text-lg mb-8">{product.description}</p>

            {/* Size Options */}
            <div className="mb-8">
              <h3 className="font-semibold mb-3">Size</h3>
              <div className="flex gap-3">
                {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
                  <button
                    key={size}
                    className="w-12 h-12 border-2 border-primary rounded-lg hover:bg-primary hover:text-white transition-colors font-semibold"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <h3 className="font-semibold mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 border rounded-lg hover:bg-secondary"
                >
                  -
                </button>
                <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 border rounded-lg hover:bg-secondary"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-8">
              <Button
                onClick={handleAddToCart}
                className="flex-1 bg-primary hover:bg-primary/90 text-white py-6 text-lg"
              >
                Add to Cart
              </Button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="px-6 py-3 border-2 border-primary rounded-lg hover:bg-primary/10 transition-colors"
              >
                <Heart className={`w-6 h-6 ${isWishlisted ? "fill-primary text-primary" : "text-primary"}`} />
              </button>
              <button className="px-6 py-3 border-2 border-primary rounded-lg hover:bg-primary/10 transition-colors">
                <Share2 className="w-6 h-6 text-primary" />
              </button>
            </div>

            {/* Product Info */}
            <div className="border-t pt-8 space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Category</span>
                <span className="font-semibold">{product.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Availability</span>
                <span className="font-semibold text-green-600">In Stock</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold">Free shipping on orders over Rs. 5000</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
