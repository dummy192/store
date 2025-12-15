"use client"

import { Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/10 py-16 md:py-24 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            <span>Discover 10,000+ restaurants near you</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
            Find Your Perfect
            <span className="text-primary"> Meal</span> Today
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty">
            Explore the best restaurants, cuisines, and dishes in your city. From local favorites to trending spots, we
            help you discover amazing food.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow-sm">
              <span className="text-2xl">🍕</span>
              <span className="text-sm font-medium text-foreground">Pizza</span>
            </div>
            <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow-sm">
              <span className="text-2xl">🍜</span>
              <span className="text-sm font-medium text-foreground">Noodles</span>
            </div>
            <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow-sm">
              <span className="text-2xl">🍛</span>
              <span className="text-sm font-medium text-foreground">Curry</span>
            </div>
            <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow-sm">
              <span className="text-2xl">🍣</span>
              <span className="text-sm font-medium text-foreground">Sushi</span>
            </div>
            <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow-sm">
              <span className="text-2xl">🌮</span>
              <span className="text-sm font-medium text-foreground">Tacos</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
