"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ProductCard } from "./product-card"

const services = [
  {
    id: "hair-styling",
    name: "Hair & Styling Enquiry",
    image: "/salon-services/hair-styling.jpg",
    hoverImage: "/salon-services/personal-grooming.jpg",
    category: "SALON SERVICES",
  },
  {
    id: "makeup",
    name: "Makeup Enquiry",
    image: "/salon-services/makeup.jpg",
    hoverImage: "/salon-services/beauty-consultation.jpg",
    category: "BEAUTY SERVICES",
  },
  {
    id: "skin-care",
    name: "Skin & Facial Care Enquiry",
    image: "/salon-services/skin-facial-care.jpg",
    hoverImage: "/salon-services/beauty-consultation.jpg",
    category: "SKIN CARE",
  },
  {
    id: "bridal-occasion",
    name: "Bridal & Occasion Enquiry",
    image: "/salon-services/bridal-occasion.jpg",
    hoverImage: "/salon-services/makeup.jpg",
    category: "SPECIAL OCCASIONS",
  },
  {
    id: "personal-grooming",
    name: "Personal Grooming Enquiry",
    image: "/salon-services/personal-grooming.jpg",
    hoverImage: "/salon-services/hair-styling.jpg",
    category: "SALON SERVICES",
  },
  {
    id: "beauty-consultation",
    name: "General Beauty Consultation",
    image: "/salon-services/beauty-consultation.jpg",
    hoverImage: "/salon-services/skin-facial-care.jpg",
    category: "PERSONALISED ENQUIRY",
  },
]

export function CollectionGrid() {
  return (
    <section id="salon-services" className="py-24 lg:py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-24"
        >
          <h2 className="font-serif text-3xl lg:text-5xl mb-4">Salon Services</h2>
          <p className="text-muted-foreground tracking-wide max-w-md mx-auto">
            Browse our service categories and contact Royal Beauty for details and appointment availability.
          </p>
        </motion.div>

        {/* Existing asymmetrical grid layout is preserved */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* First row - offset layout */}
          <div className="lg:pt-12">
            <ProductCard {...services[0]} index={0} />
          </div>
          <div>
            <ProductCard {...services[1]} index={1} />
          </div>
          <div className="lg:pt-24">
            <ProductCard {...services[2]} index={2} />
          </div>

          {/* Second row - different offset */}
          <div>
            <ProductCard {...services[3]} index={3} />
          </div>
          <div className="lg:pt-16">
            <ProductCard {...services[4]} index={4} />
          </div>
          <div className="lg:-mt-8">
            <ProductCard {...services[5]} index={5} />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16 lg:mt-24"
        >
          <Link
            href="/#contact"
            className="inline-flex items-center text-sm tracking-[0.2em] uppercase border-b border-foreground pb-1 hover:border-transparent transition-colors duration-300"
          >
            Enquire About Salon Services
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
