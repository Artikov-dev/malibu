"use client"

import { useState } from "react"
import Link from "next/link"
import { Play, X } from "lucide-react"

interface GalleryItem {
  id: number
  type: "image" | "video"
  title: string
  thumbnail: string
  url?: string
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    type: "image",
    title: "Malibu Old Ko'rinishi",
    thumbnail: "/chevrolet-malibu-front-view-luxury.jpg",
  },
  {
    id: 2,
    type: "image",
    title: "Malibu Yon Profili",
    thumbnail: "/chevrolet-malibu-side-profile-elegant.jpg",
  },
  {
    id: 3,
    type: "video",
    title: "Malibu Test Haydash",
    thumbnail: "/chevrolet-malibu-test-drive-video.jpg",
    url: "https://www.youtube.com/embed/_yuxXdICa1s?si=RhCZZ3Zvdl8B0Q6s",
  },
  {
    id: 4,
    type: "image",
    title: "Malibu Ichki Qismi",
    thumbnail: "/chevrolet-malibu-interior-luxury-dashboard.jpg",
  },
  {
    id: 5,
    type: "image",
    title: "Malibu Orqa Ko'rinishi",
    thumbnail: "/chevrolet-malibu-rear-view.jpg",
  },
  {
    id: 6,
    type: "video",
    title: "Malibu Xususiyatlari",
    thumbnail: "/chevrolet-malibu-features-showcase.jpg",
    url: "https://www.youtube.com/embed/_yuxXdICa1s?si=RhCZZ3Zvdl8B0Q6s",
  },
  {
    id: 7,
    type: "image",
    title: "Malibu Kechasi",
    thumbnail: "/chevrolet-malibu-night-photography.jpg",
  },
  {
    id: 8,
    type: "image",
    title: "Malibu G'ildiraklar",
    thumbnail: "/chevrolet-malibu-alloy-wheels.jpg",
  },
]

export default function GalleryPage() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md z-40 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-primary">
            MALIBU
          </Link>
          <div className="flex gap-8 items-center">
            <Link href="/" className="text-foreground hover:text-primary transition">
              Bosh sahifa
            </Link>
            <Link href="/models" className="text-foreground hover:text-primary transition">
              Modellar
            </Link>
            <Link href="/gallery" className="text-foreground hover:text-primary transition font-semibold">
              Galereya
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/50 to-background">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-foreground mb-4 animate-fade-in-up">Galereya</h1>
          <p className="text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Chevrolet Malibuning ajoyib rasmlari va videolarini ko'rib chiqing
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.map((item, i) => (
              <div
                key={item.id}
                className="animate-fade-in-up group cursor-pointer"
                style={{ animationDelay: `${i * 0.08}s` }}
                onClick={() => setSelectedItem(item)}
              >
                <div className="relative h-64 rounded-xl overflow-hidden bg-muted border border-border hover:border-primary transition-all duration-300">
                  {/* Image */}
                  <img
                    src={item.thumbnail || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    {item.type === "video" && (
                      <div className="bg-primary text-primary-foreground p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                        <Play size={24} fill="currentColor" />
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <p className="text-white font-semibold text-sm">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Viewer Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div className="relative max-w-4xl w-full animate-scale-in" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute -top-12 right-0 text-white hover:text-primary transition"
            >
              <X size={32} />
            </button>

            {/* Content */}
            {selectedItem.type === "image" ? (
              <div className="rounded-xl overflow-hidden">
                <img
                  src={selectedItem.thumbnail || "/placeholder.svg"}
                  alt={selectedItem.title}
                  className="w-full h-auto rounded-xl"
                />
              </div>
            ) : (
              <div className="rounded-xl overflow-hidden bg-black aspect-video">
                <iframe
                  width="100%"
                  height="100%"
                  src={selectedItem.url}
                  title={selectedItem.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            )}

            {/* Title */}
            <p className="text-white text-center mt-6 text-lg font-semibold">{selectedItem.title}</p>
          </div>
        </div>
      )}
    </div>
  )
}
