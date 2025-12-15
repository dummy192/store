"use client"

import { X, Star, Clock, MapPin, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Restaurant } from "@/lib/data"
import Image from "next/image"

interface MenuModalProps {
  restaurant: Restaurant
  onClose: () => void
}

export function MenuModal({ restaurant, onClose }: MenuModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm animate-fade-in" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-slide-up">
        {/* Header Image */}
        <div className="relative h-48">
          <Image src={restaurant.image || "/placeholder.svg"} alt={restaurant.name} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />

          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm hover:bg-card text-foreground"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </Button>

          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="text-2xl font-bold text-card mb-2">{restaurant.name}</h2>
            <p className="text-card/80 text-sm">{restaurant.cuisine.join(" • ")}</p>
          </div>
        </div>

        {/* Restaurant Info */}
        <div className="p-4 border-b border-border flex items-center gap-6 flex-wrap">
          <div className="flex items-center gap-1">
            <Star className="w-5 h-5 fill-accent text-accent" />
            <span className="font-semibold text-foreground">{restaurant.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{restaurant.city}</span>
          </div>
          <span className="text-muted-foreground">₹{restaurant.priceForTwo} for two</span>
        </div>

        {/* Menu Items */}
        <div className="p-4 overflow-y-auto max-h-[calc(90vh-300px)]">
          <h3 className="text-lg font-semibold text-foreground mb-4">Menu</h3>
          <div className="space-y-4">
            {restaurant.menu.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {item.isVeg ? (
                          <span className="w-4 h-4 border-2 border-green-600 rounded-sm flex items-center justify-center">
                            <span className="w-2 h-2 bg-green-600 rounded-full" />
                          </span>
                        ) : (
                          <span className="w-4 h-4 border-2 border-red-600 rounded-sm flex items-center justify-center">
                            <span className="w-2 h-2 bg-red-600 rounded-full" />
                          </span>
                        )}
                        <h4 className="font-medium text-foreground">{item.name}</h4>
                        {item.isBestseller && (
                          <Badge variant="secondary" className="bg-accent/20 text-accent-foreground text-xs">
                            <Flame className="w-3 h-3 mr-1" />
                            Bestseller
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-semibold text-foreground">₹{item.price}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                    >
                      Add +
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
