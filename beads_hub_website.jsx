import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function BeadsHub() {
  return (
    <div className="bg-[#f5f1eb] text-gray-800 min-h-screen">
      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-4"
        >
          Beads Hub
        </motion.h1>
        <p className="text-xl mb-6">
          Worn with roots. Crafted with memory.
        </p>
        <Button className="rounded-2xl px-6 py-3 text-lg">
          Shop Now
        </Button>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4">Our Story</h2>
        <p className="text-lg leading-relaxed">
          Beads Hub brings authentic Naga tribal jewellery from Kohima,
          Nagaland to the world. Every piece carries heritage, culture,
          and a story passed down generations.
        </p>
      </section>

      {/* Products Section */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-semibold text-center mb-10">
          Our Collections
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {["Bracelets", "Necklaces", "Premium Sets"].map((item, i) => (
            <Card key={i} className="rounded-2xl shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="h-40 bg-gray-200 rounded-xl mb-4" />
                <h3 className="text-xl font-semibold mb-2">{item}</h3>
                <p className="text-sm mb-4">
                  Handcrafted with authentic tribal artistry.
                </p>
                <Button variant="outline">Explore</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-semibold text-center mb-10">
          Why Beads Hub?
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto text-center">
          <div>
            <h3 className="font-bold text-lg mb-2">Authentic Heritage</h3>
            <p>Directly sourced from Naga artisans</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Handmade</h3>
            <p>Every piece is unique and limited</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Premium Gifting</h3>
            <p>Perfect for special occasions</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-20 px-6">
        <h2 className="text-3xl font-semibold mb-4">
          Start Your Collection Today
        </h2>
        <Button className="rounded-2xl px-6 py-3 text-lg">
          Order on WhatsApp
        </Button>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-900 text-white">
        <p>© 2025 Beads Hub | Kohima, Nagaland</p>
      </footer>
    </div>
  );
}
