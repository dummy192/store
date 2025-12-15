"use client"

import { cn } from "@/lib/utils"
import { cuisineFilters } from "@/lib/data"

interface CuisineFilterProps {
  selectedCuisine: string
  onCuisineChange: (cuisine: string) => void
}

export function CuisineFilter({ selectedCuisine, onCuisineChange }: CuisineFilterProps) {
  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Browse by Cuisine</h2>
        <div className="flex flex-wrap gap-3">
          {cuisineFilters.map((cuisine) => (
            <button
              key={cuisine}
              onClick={() => onCuisineChange(cuisine)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                "hover:scale-105 active:scale-95",
                selectedCuisine === cuisine
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
              )}
            >
              {cuisine}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
