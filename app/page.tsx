"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronRight, Play } from "lucide-react"

export default function Home() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">MALIBU</div>
          <div className="flex gap-8 items-center">
            <Link href="/" className="text-foreground hover:text-primary transition">
              Bosh sahifa
            </Link>
            <Link href="/models" className="text-foreground hover:text-primary transition">
              Modellar
            </Link>
            <Link href="/gallery" className="text-foreground hover:text-primary transition">
              Galereya
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-slide-in-left">
              <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 leading-tight">
                <span className="text-primary">Kuch</span> va <span className="text-accent">Elegansiyani</span>{" "}
                Hisoblang
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Chevrolet Malibu zamonaviy dizayn va ilg'or texnologiyani birlashtiradi. Ishonch, uslub va qulaylik
                bilan haydang.
              </p>
              <div className="flex gap-4">
                <Link
                  href="/models"
                  className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition flex items-center gap-2"
                >
                  Modellarni Ko'rish <ChevronRight size={20} />
                </Link>
                <button
                  onClick={() => setIsVideoPlaying(true)}
                  className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/10 transition flex items-center gap-2"
                >
                  <Play size={20} /> Videoni Ko'rish
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="animate-slide-in-right">
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/chevrolet-malibu-luxury-sedan-side-view.jpg"
                  alt="Chevrolet Malibu"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">Nega Malibu Tanlash?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Ilg'or Xavfsizlik",
                desc: "Sizni va oilangizni himoya qilish uchun eng yangi xavfsizlik xususiyatlari",
              },
              {
                title: "Yoqilg'i Samaradorligi",
                desc: "Ishlashni yo'qotmasdan yaxshi yoqilg'i iqtisodiyoti uchun optimallashtirilgan dvigatellar",
              },
              {
                title: "Premium Qulaylik",
                desc: "Ergonomik o'rindiqlari va iqlim nazorati bilan hashamatli ichki qism",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="animate-fade-in-up p-8 bg-card rounded-xl border border-border hover:shadow-lg transition"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

 {/* Video Modal */}
{isVideoPlaying && (
  <div
    className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
    onClick={() => setIsVideoPlaying(false)}
  >
    <div
      className="bg-card rounded-xl overflow-hidden max-w-2xl w-full animate-scale-in"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="aspect-video bg-black">
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/_yuxXdICa1s?si=RhCZZ3Zvdl8B0Q6s"
          title="Malibu Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  </div>
)}

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Kelajakni Haydashga Tayyor?</h2>
          <p className="text-lg mb-8 opacity-90">
            Sizning turmush tarzingizga mos keladigan mukammal Malibu modelini toping
          </p>
          <Link
            href="/models"
            className="bg-primary-foreground text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary-foreground/90 transition inline-block"
          >
            Barcha Modellarni Ko'rish
          </Link>
        </div>
      </section>
    </div>
  )
}
