import { Card } from "@/components/ui/card"

export function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-block">
              <span className="px-4 py-2 bg-accent/10 backdrop-blur-sm text-accent-foreground rounded-full text-sm font-medium border border-accent/20">
                Since 2009
              </span>
            </div>

            <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight">Our Sweet Story</h2>

            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                Sweet Delights was born from a passion for creating exceptional homemade sweets that bring joy to every
                moment. Our journey began in a small kitchen where traditional recipes met modern creativity.
              </p>
              <p>
                Today, we continue to honor time-tested methods while embracing innovation. Each sweet tells a story of
                dedication, craftsmanship, and the pursuit of perfection. We source only the finest ingredients,
                ensuring that every bite is a moment of pure delight.
              </p>
              <p>
                Our commitment extends beyond creating delicious sweets. We believe in building relationships with our
                customers, understanding their preferences, and delivering personalized experiences that exceed
                expectations.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <Card className="p-6 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300">
                <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  15+
                </div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </Card>
              <Card className="p-6 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border-accent/20 hover:border-accent/40 transition-all duration-300">
                <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  50+
                </div>
                <div className="text-sm text-muted-foreground">Unique Recipes</div>
              </Card>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 animate-in fade-in slide-in-from-right duration-700">
            <div className="space-y-6">
              <div className="h-72 rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="https://i.pinimg.com/736x/9c/eb/0b/9ceb0bf461171339265101bce9e8d713.jpg"
                  alt="Artisan candy maker carefully crafting colorful sweets in bright modern kitchen"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.src = "https://pinchofyum.com/wp-content/uploads/Caramel-Brownies-Close-Up.jpg"
                  }}
                />
              </div>
              <div className="h-56 rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="https://pinchofyum.com/wp-content/uploads/Salted-Caramel-Brownies-Before-Baking.jpg"
                  alt="Vintage copper pots and premium candy making tools on marble counter"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.src = "https://i.pinimg.com/236x/30/e0/8f/30e08f4241040116c0d92fd4e1d868cb.jpg"
                  }}
                />
              </div>
            </div>
            <div className="space-y-6 pt-12">
              <div className="h-56 rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="https://pinchofyum.com/wp-content/uploads/Soft-Caramels.jpg"
                  alt="Assorted colorful handmade candies in elegant glass jars on wooden shelf"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.src = "https://i.pinimg.com/236x/c7/b9/be/c7b9bee948ba9f00c364cb59ef2778c2.jpg"
                  }}
                />
              </div>
              <div className="h-72 rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="https://pinchofyum.com/wp-content/uploads/Salted-Caramel-Brownies-Overhead.jpg"
                  alt="Premium natural ingredients vanilla beans chocolate bars honey almonds"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.src = "https://i.pinimg.com/236x/9c/06/5c/9c065ca6c4bbf027ad9a24701eb9319e.jpg"
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
