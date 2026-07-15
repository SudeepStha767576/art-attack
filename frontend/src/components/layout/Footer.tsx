import { Link } from 'react-router-dom'
import { Palette } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#f3ebe0] text-[#2d1b0e] mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="text-center md:text-left">
            <Link to="/" className="inline-flex items-center gap-2 mb-3">
              <Palette className="h-5 w-5 text-[#c1440e]" />
              <span className="text-lg font-bold">Art<span className="text-[#c1440e]">Attack</span></span>
            </Link>
            <p className="text-sm text-[#7a6555] max-w-xs">
              Your Creative Journey Starts Here
            </p>
          </div>

          <div className="flex gap-8 text-sm">
            <Link to="/products" className="text-[#7a6555] hover:text-[#c1440e] transition-colors">Shop</Link>
            <Link to="/orders" className="text-[#7a6555] hover:text-[#c1440e] transition-colors">My Orders</Link>
            <Link to="/cart" className="text-[#7a6555] hover:text-[#c1440e] transition-colors">Cart</Link>
            <Link to="/login" className="text-[#7a6555] hover:text-[#c1440e] transition-colors">Sign In</Link>
          </div>
        </div>

        <div className="border-t border-[#e8ddd0] mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#7a6555]/60">&copy; {new Date().getFullYear()} ArtAttack Nepal</p>
          <span className="text-xs text-[#7a6555]/60">Payments by Khalti</span>
        </div>
      </div>
    </footer>
  )
}
