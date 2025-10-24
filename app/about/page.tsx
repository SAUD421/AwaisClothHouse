"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { motion } from "framer-motion"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold mb-4">About AWAIS CLOTH HOUSE</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Crafting elegance and style for over a decade
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img src="/fashion-boutique-interior.png" alt="Our Store" className="rounded-lg shadow-lg" />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl font-serif font-bold mb-6">Our Story</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              AWAIS CLOTH HOUSE was founded with a passion for bringing premium, elegant clothing to women who
              appreciate quality and style. What started as a small boutique has grown into a trusted name in the
              fashion industry.
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              We believe that every woman deserves to feel confident and beautiful in what she wears. Our carefully
              curated collections of stitched and unstitched fabrics are designed to celebrate femininity and elegance.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, we continue to uphold our commitment to quality, craftsmanship, and customer satisfaction, serving
              thousands of happy customers across the country.
            </p>
          </motion.div>
        </div>

        {/* Mission & Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "Our Mission",
              description:
                "To provide premium quality clothing that empowers women to express their unique style and personality.",
            },
            {
              title: "Our Vision",
              description:
                "To be the leading fashion destination known for elegance, quality, and exceptional customer service.",
            },
            {
              title: "Our Values",
              description: "Quality, integrity, innovation, and customer-centricity guide everything we do.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-secondary/30 rounded-lg p-8 text-center"
            >
              <h3 className="text-2xl font-serif font-bold mb-4">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-serif font-bold mb-4">Meet Our Team</h2>
          <p className="text-muted-foreground text-lg mb-12">Passionate professionals dedicated to your satisfaction</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Fatima Malik", role: "Founder & Designer" },
              { name: "Ayesha Khan", role: "Collections Manager" },
              { name: "Zainab Ahmed", role: "Customer Relations" },
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <img
                  src={`/professional-woman-.jpg?height=300&width=300&query=professional%20woman%20${index}`}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6 text-center">
                  <h3 className="font-serif font-bold text-lg">{member.name}</h3>
                  <p className="text-primary text-sm">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
