"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Star, ArrowRight } from "lucide-react"

const products = [
  {
    name: "Chocolate Truffles",
    description: "Rich, handmade chocolate truffles with premium cocoa",
    price: "$15.99",
    image: "https://pinchofyum.com/wp-content/uploads/Caramel-Brownies-Close-Up.jpg",
    rating: 5,
  },
  {
    name: "Turkish Delight",
    description: "Authentic rose and pistachio flavored soft candy",
    price: "$12.99",
    image: "https://i.pinimg.com/736x/9c/eb/0b/9ceb0bf461171339265101bce9e8d713.jpg",
    rating: 5,
  },
  {
    name: "Caramel Squares",
    description: "Buttery soft caramel with sea salt finish",
    price: "$13.99",
    image: "https://pinchofyum.com/wp-content/uploads/Soft-Caramels.jpg",
    rating: 5,
  },
  {
    name: "Fruit Jellies",
    description: "Natural fruit jellies in assorted flavors",
    price: "$10.99",
    image: "https://pinchofyum.com/wp-content/uploads/Salted-Caramel-Brownies-on-Parchment.jpg",
    rating: 5,
  },
  {
    name: "Nougat Selection",
    description: "Soft Italian nougat with honey and almonds",
    price: "$16.99",
    image: "https://pinchofyum.com/wp-content/uploads/Salted-Caramel-Brownies-Overhead.jpg",
    rating: 5,
  },
  {
    name: "Toffee Crunch",
    description: "English toffee with butter and almond pieces",
    price: "$14.99",
    image: "https://i.pinimg.com/236x/30/e0/8f/30e08f4241040116c0d92fd4e1d868cb.jpg",
    rating: 5,
  },
]

export function Products() {
  return (
    <section id="products" className="py-24 bg-gradient-to-b from-background to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 animate-in fade-in duration-700">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-primary/10 backdrop-blur-sm text-primary rounded-full text-sm font-medium border border-primary/20">
              Our Bestsellers
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">Our Collection</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Handpicked selection of our most loved artisan sweets
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm group hover:shadow-2xl hover:border-primary/30 transition-all duration-500 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-80 overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.src = "https://i.pinimg.com/236x/c7/b9/be/c7b9bee948ba9f00c364cb59ef2778c2.jpg"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Floating rating badge */}
                <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1 shadow-lg">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="text-sm font-semibold">{product.rating}</span>
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-serif font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-border/50">
                  <span className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {product.price}
                  </span>
                  <Button size="sm" className="group/button shadow-md">
                    <ShoppingCart className="h-4 w-4 mr-2 transition-transform group-hover/button:scale-110" />
                    Add
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button size="lg" variant="outline" className="text-base bg-transparent">
            View All Products
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
