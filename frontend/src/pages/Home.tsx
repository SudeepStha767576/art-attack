import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import ProductCard from '@/components/ProductCard'
import { api } from '@/lib/api'
import type { Product } from '@/types'
import { ArrowRight, Paintbrush, Palette } from 'lucide-react'

export default function Home() {
  const [featured, setFeatured] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api<{ products: Product[] }>('/products/featured')
      .then((data) => setFeatured(data.products))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {/* Hero - warm cream gradient, centered */}
      <section className="relative hero-gradient overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="relative max-w-6xl mx-auto px-6 py-28 md:py-40">
          <div className="text-center max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center justify-center gap-2 mb-6">
                <Paintbrush className="h-5 w-5 text-[#c1440e]" />
                <span className="text-[#c1440e] text-xs uppercase tracking-[0.3em] font-semibold">Premium Art Supplies</span>
                <Paintbrush className="h-5 w-5 text-[#c1440e] scale-x-[-1]" />
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-[#2d1b0e] leading-[1.05] mb-6">
                Unleash Your
                <br />
                <span className="text-gradient">Creativity</span>
              </h1>
              <p className="text-[#7a6555] text-lg md:text-xl mb-10 max-w-md mx-auto leading-relaxed">
                Discover premium brushes, paints, canvases, and everything you need to bring your artistic vision to life.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center gap-4"
            >
              <Link to="/products">
                <Button size="lg" className="bg-[#c1440e] hover:bg-[#a93a0c] text-white font-bold px-8 h-12 rounded-full">
                  Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Decorative palette icon */}
          <div className="hidden lg:block absolute right-16 top-1/2 -translate-y-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
              animate={{ opacity: 0.08, scale: 1, rotate: 0 }}
              transition={{ duration: 1 }}
            >
              <Palette className="h-80 w-80 text-[#c1440e]" strokeWidth={0.5} />
            </motion.div>
          </div>
          <div className="hidden lg:block absolute left-12 bottom-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.06, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <Paintbrush className="h-40 w-40 text-[#c1440e] rotate-45" strokeWidth={0.5} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="text-[#c1440e] text-xs uppercase tracking-[0.2em] font-semibold mb-2">New In</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#2d1b0e]">Latest Arrivals</h2>
          </div>
          <Link to="/products" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-[#c1440e] hover:text-[#a93a0c] transition-colors">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-[340px] rounded-xl" />)}
          </div>
        ) : featured.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {featured.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 * i }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-muted-foreground">
            <Palette className="h-16 w-16 mx-auto mb-4 opacity-10" />
            <p className="text-lg">No products available yet. Check back soon!</p>
          </div>
        )}

        <div className="sm:hidden text-center mt-8">
          <Link to="/products">
            <Button variant="outline" className="rounded-full border-[#c1440e] text-[#c1440e] hover:bg-[#c1440e]/10">View All Products <ArrowRight className="ml-2 h-4 w-4" /></Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
