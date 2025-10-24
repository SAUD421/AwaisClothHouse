"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { dummyProducts } from "@/lib/dummy-data"
import { useState } from "react"
import { motion } from "framer-motion"

export default function CollectionPage() {
  const [activeTab, setActiveTab] = useState<"stitched" | "unstitched">("stitched")

  const filteredProducts = dummyProducts.filter((p) => p.type === activeTab)

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold mb-4">Our Collections</h1>
          <p className="text-muted-foreground text-lg">Explore our premium stitched and unstitched collections</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-4 mb-12 justify-center">
          {["stitched", "unstitched"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as "stitched" | "unstitched")}
              className={`px-8 py-3 rounded-lg font-semibold transition-all ${
                activeTab === tab ? "bg-primary text-white" : "bg-secondary/30 text-foreground hover:bg-secondary/50"
              }`}
            >
              {tab === "stitched" ? "Stitched Collection" : "Unstitched Collection"}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard
                id={product._id}
                name={product.name}
                price={product.price}
                image={product.image}
                type={product.type}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
