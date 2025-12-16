import { Card } from "@/components/ui/card"
import { Droplet, Syringe, Beaker, Shield } from "lucide-react"

const categories = [
  {
    icon: Droplet,
    title: "Blood Collection",
    description: "Sterile collection tubes and containers",
    color: "text-primary",
  },
  {
    icon: Syringe,
    title: "Needles & Lancets",
    description: "Precision medical needles",
    color: "text-accent",
  },
  {
    icon: Beaker,
    title: "Lab Equipment",
    description: "Testing and analysis tools",
    color: "text-secondary",
  },
  {
    icon: Shield,
    title: "Safety Supplies",
    description: "Protection and compliance gear",
    color: "text-primary",
  },
]

export function Categories() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Product Categories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need for professional phlebotomy and blood collection
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer group">
                <div className={`${category.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{category.title}</h3>
                <p className="text-sm text-muted-foreground">{category.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
