import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { formatPrice } from '@/lib/api'
import type { Product } from '@/types'
import { Palette } from 'lucide-react'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative rounded-2xl border border-[#e8ddd0] bg-[#fff8f0] overflow-hidden hover:shadow-xl hover:shadow-[#c1440e]/10 transition-all duration-300 hover:scale-[1.03]">
        {product.quantity <= 0 && (
          <Badge variant="destructive" className="absolute top-3 left-3 z-10 text-[10px] uppercase tracking-wider">
            Out of Stock
          </Badge>
        )}

        <div className="aspect-square bg-[#f3ebe0]/50 overflow-hidden flex items-center justify-center">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <Palette className="h-16 w-16 text-[#e8ddd0]" />
          )}
        </div>

        <div className="p-4">
          {product.category_name && (
            <p className="text-[10px] uppercase tracking-[0.15em] text-[#c1440e] font-semibold mb-1">{product.category_name}</p>
          )}
          <h3 className="text-sm font-medium leading-snug line-clamp-2 mb-2 text-[#2d1b0e] group-hover:text-[#c1440e] transition-colors">
            {product.name}
          </h3>
          <p className="text-base font-bold text-[#2d1b0e]">{formatPrice(product.price)}</p>
        </div>
      </div>
    </Link>
  )
}
