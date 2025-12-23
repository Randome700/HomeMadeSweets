import { Sparkles, Heart, Leaf, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Sparkles,
    title: "Artisan Crafted",
    description: "Each sweet is meticulously handcrafted by skilled artisans with years of experience.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every batch is prepared with passion, care, and attention to detail.",
  },
  {
    icon: Leaf,
    title: "Natural Ingredients",
    description: "We use only the finest, all-natural ingredients with no artificial additives.",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized for excellence in taste, quality, and presentation.",
  },
]

export function Features() {
  return (
    <section className="py-24 bg-gradient-to-b from-secondary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 animate-in fade-in duration-700">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-primary/10 backdrop-blur-sm text-primary rounded-full text-sm font-medium border border-primary/20">
              What Makes Us Special
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">Why Choose Us</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Discover what makes our homemade sweets truly special
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-2xl hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-8 space-y-4">
                <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-card-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
