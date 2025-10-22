"use client"

import { useState } from "react"
import Link from "next/link"

interface Model {
  id: number
  name: string
  year: string
  price: string
  image: string
  specs: string[]
  color: string
  category: string
}

const models: Model[] = [
  {
    id: 1,
    name: "Malibu LS",
    year: "2024",
    price: "$28,500",
    image: "/chevrolet-malibu-ls-sedan.jpg",
    specs: ["1.5L Turbo Engine", "160 HP", "FWD", "Bluetooth", "Backup Camera"],
    color: "from-blue-600 to-blue-400",
    category: "standart",
  },
  {
    id: 2,
    name: "Malibu LT",
    year: "2024",
    price: "$31,200",
    image: "/chevrolet-malibu-lt-luxury-sedan.jpg",
    specs: ["1.5L Turbo Engine", "160 HP", "FWD", "Apple CarPlay", "Sunroof"],
    color: "from-slate-700 to-slate-500",
    category: "luxury",
  },
  {
    id: 3,
    name: "Malibu RS",
    year: "2024",
    price: "$34,800",
    image: "/chevrolet-malibu-rs-sport-sedan.jpg",
    specs: ["1.5L Turbo Engine", "160 HP", "FWD", "Sport Suspension", "Leather Seats"],
    color: "from-red-600 to-red-400",
    category: "sport",
  },
  {
    id: 4,
    name: "Malibu Premier",
    year: "2024",
    price: "$38,500",
    image: "/chevrolet-malibu-premier-premium-sedan.jpg",
    specs: ["1.5L Turbo Engine", "160 HP", "FWD", "Premium Audio", "Panoramic Sunroof"],
    color: "from-amber-600 to-amber-400",
    category: "premium",
  },
  {
    id: 5,
    name: "Malibu Hybrid",
    year: "2024",
    price: "$32,900",
    image: "/chevrolet-malibu-hybrid-eco-sedan.jpg",
    specs: ["1.8L Hybrid", "181 HP", "FWD", "Eco Mode", "Better Fuel Economy"],
    color: "from-green-600 to-green-400",
    category: "eco",
  },
  {
    id: 6,
    name: "Malibu High Country",
    year: "2024",
    price: "$41,200",
    image: "/chevrolet-malibu-high-country-premium-luxury.jpg",
    specs: ["1.5L Turbo Engine", "160 HP", "FWD", "Luxury Package", "Advanced Safety"],
    color: "from-purple-600 to-purple-400",
    category: "premium",
  },
  {
    id: 7,
    name: "Malibu 2.4 Atmosphere",
    year: "2024",
    price: "$35,900",
    image: "/chevrolet-malibu-2-4-atmosphere.jpg",
    specs: ["2.4L Engine", "175 HP", "FWD", "Atmosphere Package", "Advanced Tech"],
    color: "from-cyan-600 to-cyan-400",
    category: "atmosphere",
  },
]

const categories = [
  { id: "all", label: "Barcha Modellar" },
  { id: "standart", label: "Standart" },
  { id: "luxury", label: "Hashamat" },
  { id: "sport", label: "Sport" },
  { id: "eco", label: "Ekologik" },
  { id: "atmosphere", label: "Atmosfera" },
  { id: "premium", label: "Premium" },
]

export default function ModelsPage() {
  const [selectedModel, setSelectedModel] = useState<Model | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredModels = selectedCategory === "all" ? models : models.filter((m) => m.category === selectedCategory)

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
            <Link href="/models" className="text-foreground hover:text-primary transition font-semibold">
              Modellar
            </Link>
            <Link href="/gallery" className="text-foreground hover:text-primary transition">
              Galereya
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/50 to-background">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-foreground mb-4 animate-fade-in-up">Barcha Malibu Modellar</h1>
          <p className="text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Sizning turmush tarzingizga va byudjetingizga mos keladigan mukammal Malibu modelini tanlang
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm font-semibold text-muted-foreground mb-4">Kategoriya bo'yicha filtrlash:</p>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Models Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredModels.map((model, i) => (
              <div
                key={model.id}
                className="animate-fade-in-up group cursor-pointer"
                style={{ animationDelay: `${i * 0.1}s` }}
                onClick={() => setSelectedModel(model)}
              >
                <div className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-xl">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden bg-muted">
                    <img
                      src={model.image || "/placeholder.svg"}
                      alt={model.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${model.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                    ></div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">{model.name}</h3>
                        <p className="text-sm text-muted-foreground">{model.year}</p>
                      </div>
                      <span className="text-xl font-bold text-primary">{model.price}</span>
                    </div>

                    {/* Specs */}
                    <div className="space-y-2 mb-6">
                      {model.specs.slice(0, 3).map((spec, idx) => (
                        <p key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                          {spec}
                        </p>
                      ))}
                    </div>

                    <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-semibold hover:bg-primary/90 transition">
                      Tafsilotlarni Ko'rish
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Model Detail Modal */}
      {selectedModel && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedModel(null)}
        >
          <div
            className="bg-card rounded-2xl overflow-hidden max-w-2xl w-full animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={`h-64 bg-gradient-to-br ${selectedModel.color} relative`}>
              <img
                src={selectedModel.image || "/placeholder.svg"}
                alt={selectedModel.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedModel(null)}
                className="absolute top-4 right-4 bg-background/80 hover:bg-background p-2 rounded-full transition"
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-foreground">{selectedModel.name}</h2>
                  <p className="text-muted-foreground">{selectedModel.year}</p>
                </div>
                <span className="text-3xl font-bold text-primary">{selectedModel.price}</span>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Texnik Xususiyatlari</h3>
                <div className="grid grid-cols-2 gap-4">
                  {selectedModel.specs.map((spec, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg">
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      <span className="text-foreground">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition">
                Test Haydashni So'rash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
