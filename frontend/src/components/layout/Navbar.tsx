import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ShoppingCart, Menu, LogOut, Palette } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import { useState } from 'react'

export default function Navbar() {
  const { user, logout, isAdmin, loading } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path: string) => location.pathname === path

  const navLinkClass = (path: string) =>
    `text-sm font-medium px-4 py-1.5 rounded-full transition-all ${
      isActive(path)
        ? 'bg-[#c1440e] text-white'
        : 'text-[#5a4535] hover:bg-[#c1440e]/10 hover:text-[#c1440e]'
    }`

  return (
    <nav className="sticky top-0 z-50 bg-[#faf5ef]/95 backdrop-blur-md border-b border-[#e8ddd0]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <Palette className="h-6 w-6 text-[#c1440e] group-hover:rotate-12 transition-transform" />
            <span className="text-lg font-bold tracking-tight text-[#2d1b0e]">
              Art<span className="text-[#c1440e]">Attack</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {isAdmin ? (
              <>
                <Link to="/admin" className={navLinkClass('/admin')}>Dashboard</Link>
                <Link to="/admin/products" className={navLinkClass('/admin/products')}>Products</Link>
                <Link to="/admin/orders" className={navLinkClass('/admin/orders')}>Orders</Link>
              </>
            ) : (
              <>
                <Link to="/" className={navLinkClass('/')}>Home</Link>
                <Link to="/products" className={navLinkClass('/products')}>Shop</Link>
                {user && <Link to="/orders" className={navLinkClass('/orders')}>My Orders</Link>}
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {user && !isAdmin && (
              <>
                <Link to="/cart" className="relative inline-flex items-center justify-center h-9 w-9 rounded-full hover:bg-[#c1440e]/10 transition-colors">
                  <ShoppingCart className="h-[18px] w-[18px] text-[#5a4535]" />
                  {count > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 h-[18px] min-w-[18px] flex items-center justify-center rounded-full bg-[#c1440e] text-white text-[10px] font-bold px-1">
                      {count}
                    </span>
                  )}
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="hidden md:inline-flex text-[#7a6555] hover:text-[#c1440e] hover:bg-[#c1440e]/10 gap-1">
                  <LogOut className="h-3.5 w-3.5" />
                </Button>
              </>
            )}
            {user && isAdmin && (
              <Button variant="ghost" size="sm" onClick={handleLogout} className="hidden md:inline-flex text-[#7a6555] hover:text-[#c1440e] hover:bg-[#c1440e]/10 gap-1">
                <LogOut className="h-3.5 w-3.5" /> Logout
              </Button>
            )}
            {!loading && !user && (
              <div className="hidden md:flex items-center gap-3">
                <Link to="/login"><Button variant="ghost" size="sm" className="text-[#5a4535] hover:text-[#c1440e] hover:bg-[#c1440e]/10">Sign In</Button></Link>
                <Link to="/signup"><Button size="sm" className="bg-[#c1440e] hover:bg-[#a93a0c] text-white font-semibold rounded-full px-5">Sign Up</Button></Link>
              </div>
            )}

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger className="md:hidden ml-1 inline-flex items-center justify-center h-9 w-9 rounded-full hover:bg-[#c1440e]/10 transition-colors">
                <Menu className="h-5 w-5 text-[#2d1b0e]" />
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-[#faf5ef] border-[#e8ddd0] p-0">
                <div className="p-6">
                  <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2 mb-8">
                    <Palette className="h-5 w-5 text-[#c1440e]" />
                    <span className="font-bold text-lg text-[#2d1b0e]">Art<span className="text-[#c1440e]">Attack</span></span>
                  </Link>
                  <div className="space-y-1">
                    {isAdmin ? (
                      <>
                        <Link to="/admin" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-[#5a4535] hover:text-[#c1440e] hover:bg-[#c1440e]/10 text-sm font-medium">Dashboard</Link>
                        <Link to="/admin/products" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-[#5a4535] hover:text-[#c1440e] hover:bg-[#c1440e]/10 text-sm font-medium">Products</Link>
                        <Link to="/admin/orders" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-[#5a4535] hover:text-[#c1440e] hover:bg-[#c1440e]/10 text-sm font-medium">Orders</Link>
                      </>
                    ) : (
                      <>
                        <Link to="/" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-[#5a4535] hover:text-[#c1440e] hover:bg-[#c1440e]/10 text-sm font-medium">Home</Link>
                        <Link to="/products" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-[#5a4535] hover:text-[#c1440e] hover:bg-[#c1440e]/10 text-sm font-medium">Shop</Link>
                        {user && <Link to="/orders" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-[#5a4535] hover:text-[#c1440e] hover:bg-[#c1440e]/10 text-sm font-medium">My Orders</Link>}
                      </>
                    )}
                  </div>
                  <Separator className="my-6 bg-[#e8ddd0]" />
                  {!user ? (
                    <div className="space-y-2">
                      <Link to="/login" onClick={() => setOpen(false)}><Button variant="outline" className="w-full border-[#e8ddd0] text-[#2d1b0e] hover:bg-[#c1440e]/10 hover:text-[#c1440e]">Sign In</Button></Link>
                      <Link to="/signup" onClick={() => setOpen(false)}><Button className="w-full bg-[#c1440e] hover:bg-[#a93a0c] text-white font-semibold">Sign Up</Button></Link>
                    </div>
                  ) : (
                    <Button variant="ghost" onClick={() => { handleLogout(); setOpen(false) }} className="w-full justify-start gap-2 text-[#7a6555] hover:text-[#c1440e] hover:bg-[#c1440e]/10">
                      <LogOut className="h-4 w-4" /> Sign Out
                    </Button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
