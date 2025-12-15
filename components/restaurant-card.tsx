"use client"

import { Star, Clock, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Restaurant } from "@/lib/data"
import Image from "next/image"

interface RestaurantCardProps {
  restaurant: Restaurant
  onClick: () => void
}

export function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  return (
    <Card
      className="group cursor-pointer overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card"
      onClick={onClick}
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={restaurant.image || "/placeholder.svg"}
          alt={restaurant.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {restaurant.isPromoted && (
            <Badge className="bg-primary text-primary-foreground border-0">
              <Sparkles className="w-3 h-3 mr-1" />
              Promoted
            </Badge>
          )}
          {restaurant.discount && (
            <Badge variant="secondary" className="bg-accent text-accent-foreground border-0 font-semibold">
              {restaurant.discount}
            </Badge>
          )}
        </div>

        {/* Rating */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-card/95 backdrop-blur-sm px-2 py-1 rounded-md">
          <Star className="w-4 h-4 fill-accent text-accent" />
          <span className="font-semibold text-sm text-foreground">{restaurant.rating}</span>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
          {restaurant.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-3">{restaurant.cuisine.join(", ")}</p>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <span className="text-muted-foreground">₹{restaurant.priceForTwo} for two</span>
        </div>
      </CardContent>
    </Card>
  )
}
