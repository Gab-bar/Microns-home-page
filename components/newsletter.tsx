import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"

export function Newsletter() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
        <p className="text-lg mb-8 opacity-90">
          Get the latest product updates, industry insights, and exclusive offers delivered to your inbox
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Mail className="absolute left-3 top-3 w-5 h-5 opacity-50" />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-primary-foreground text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Subscribe</Button>
        </div>
      </div>
    </section>
  )
}
