"use client"

import type { Restaurant } from "@/lib/data"
import { RestaurantCard } from "./restaurant-card"

interface RestaurantGridProps {
  restaurants: Restaurant[]
  onRestaurantClick: (restaurant: Restaurant) => void
}

export function RestaurantGrid({ restaurants, onRestaurantClick }: RestaurantGridProps) {
  if (restaurants.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="text-6xl mb-4">🍽️</div>
        <h3 className="text-xl font-semibold text-foreground mb-2">No restaurants found</h3>
        <p className="text-muted-foreground">Try adjusting your filters or search query</p>
      </div>
    )
  }

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">{restaurants.length} Restaurants</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {restaurants.map((restaurant, index) => (
            <div key={restaurant.id} className="animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
              <RestaurantCard restaurant={restaurant} onClick={() => onRestaurantClick(restaurant)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
