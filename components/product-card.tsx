"use client"

import { useState } from "react"
import Image from "next/image"
import { assetPath } from "@/lib/asset-path"
import { motion } from "framer-motion"
import Link from "next/link"

interface ProductCardProps {
  id: string
  name: string
  image: string
  hoverImage: string
  category: string
  index: number
}

export function ProductCard({ name, image, hoverImage, category, index }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const enquiryUrl = `https://wa.me/916362253633?text=${encodeURIComponent(
    `Hello Royal Beauty Salon & Academy, I would like to enquire about ${name}.`,
  )}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
    >
      <Link
        href={enquiryUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-4">
          {/* Salon service images use the existing hover transition */}
          <Image
            src={assetPath(image || "/placeholder.svg")}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
            className={`object-cover transition-opacity duration-700 ease-in-out ${
              isHovered ? "opacity-0" : "opacity-100"
            }`}
          />
          <Image
            src={assetPath(hoverImage || "/placeholder.svg")}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
            className={`object-cover transition-opacity duration-700 ease-in-out ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />
          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.1)]"
          />
        </div>

        <div className="space-y-1">
          <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground">{category}</p>
          <h3 className="font-serif text-lg">{name}</h3>
          <p className="text-sm text-muted-foreground tracking-wide">WhatsApp to enquire</p>
        </div>
      </Link>
    </motion.div>
  )
}
