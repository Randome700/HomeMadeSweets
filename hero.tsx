"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-secondary/5 to-background pt-20"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Content */}
        <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
          <div className="inline-block">
            <span className="px-4 py-2 bg-gradient-to-r from-primary/20 to-accent/20 backdrop-blur-sm text-foreground rounded-full text-sm font-medium border border-primary/30">
              Handcrafted with Love
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground leading-[1.1] text-balance">
            Sweetness
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Redefined
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl text-pretty">
            Experience the artistry of homemade sweets. Every piece is carefully crafted using premium ingredients and
            traditional recipes passed down through generations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={() => scrollToSection("products")} className="group text-base">
              Explore Collection
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollToSection("about")} className="text-base">
              Our Story
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border/50">
            <div className="space-y-1">
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                100+
              </div>
              <div className="text-sm text-muted-foreground">Varieties</div>
            </div>
            <div className="space-y-1">
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                5★
              </div>
              <div className="text-sm text-muted-foreground">Rating</div>
            </div>
            <div className="space-y-1">
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                10k+
              </div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
          </div>
        </div>

        <div className="relative h-[500px] lg:h-[700px] animate-in fade-in slide-in-from-right duration-700">
          <div className="absolute inset-0 grid grid-cols-2 gap-4">
            {/* Top left - large image */}
            <div className="relative row-span-2 rounded-3xl overflow-hidden group">
              <img
                src="https://i.pinimg.com/736x/9c/eb/0b/9ceb0bf461171339265101bce9e8d713.jpg"
                alt="Assorted colorful homemade sweets and candies arranged beautifully"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  e.currentTarget.src = "https://pinchofyum.com/wp-content/uploads/Caramel-Brownies-Close-Up.jpg"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Top right */}
            <div className="relative rounded-3xl overflow-hidden group">
              <img
                src="https://pinchofyum.com/wp-content/uploads/Salted-Caramel-Brownies-on-Parchment.jpg"
                alt="Elegant chocolate truffles dusted with cocoa powder"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  e.currentTarget.src = "https://i.pinimg.com/236x/30/e0/8f/30e08f4241040116c0d92fd4e1d868cb.jpg"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Bottom right - stacked */}
            <div className="relative rounded-3xl overflow-hidden group">
              <img
                src="https://pinchofyum.com/wp-content/uploads/Soft-Caramels.jpg"
                alt="Golden honey candies and caramel squares"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  e.currentTarget.src = "https://i.pinimg.com/236x/c7/b9/be/c7b9bee948ba9f00c364cb59ef2778c2.jpg"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 bg-card border-2 border-primary/20 rounded-2xl p-6 shadow-2xl backdrop-blur-sm animate-float">
            <div className="text-sm text-muted-foreground mb-1">Fresh Daily</div>
            <div className="text-2xl font-bold text-primary">100% Natural</div>
          </div>
        </div>
      </div>
    </section>
  )
}
