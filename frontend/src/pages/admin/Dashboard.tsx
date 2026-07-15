import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Package, ShoppingBag, TrendingUp, Clock, Plus, Palette, ChevronRight } from 'lucide-react'
import { api, formatPrice } from '@/lib/api'
import { useAuth } from '@/context/AuthContext'

interface Stats {
  total_products: number
  total_orders: number
  total_revenue: number
  pending_delivery: number
}

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api<{ stats: Stats }>('/admin/stats')
      .then((data) => setStats(data.stats))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Skeleton className="h-8 w-64 mb-8" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}</div>
    </div>
  )

  const cards = [
    { label: 'Products', value: stats?.total_products ?? 0, icon: Package, bg: 'bg-[#c1440e]', format: false },
    { label: 'Orders', value: stats?.total_orders ?? 0, icon: ShoppingBag, bg: 'bg-[#2d6a4f]', format: false },
    { label: 'Revenue', value: stats?.total_revenue ?? 0, icon: TrendingUp, bg: 'bg-[#b8860b]', format: true },
    { label: 'Pending', value: stats?.pending_delivery ?? 0, icon: Clock, bg: 'bg-[#5a4535]', format: false },
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="bg-gradient-to-r from-[#c1440e] to-[#d4622a] rounded-2xl p-8 mb-8 text-white relative overflow-hidden">
        <div className="absolute right-6 top-6 opacity-10">
          <Palette className="h-32 w-32" />
        </div>
        <p className="text-white/70 text-sm mb-1">Welcome back,</p>
        <h1 className="text-3xl font-bold mb-4">{user?.full_name}</h1>
        <Link to="/admin/products/add">
          <Button className="bg-white text-[#c1440e] hover:bg-white/90 font-semibold gap-1">
            <Plus className="h-4 w-4" /> Add New Product
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => (
          <div key={c.label} className={`${c.bg} rounded-2xl p-5 text-white`}>
            <c.icon className="h-5 w-5 opacity-70 mb-3" />
            <p className="text-2xl font-bold">{c.format ? formatPrice(c.value) : c.value}</p>
            <p className="text-xs opacity-70 mt-1 uppercase tracking-wider">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Link to="/admin/products" className="group bg-[#fff8f0] border border-[#e8ddd0] rounded-2xl p-6 hover:shadow-md transition-all flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#c1440e]/10 flex items-center justify-center">
              <Package className="h-6 w-6 text-[#c1440e]" />
            </div>
            <div>
              <h3 className="font-bold text-[#2d1b0e]">Manage Products</h3>
              <p className="text-sm text-muted-foreground">Edit, delist, or update inventory</p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-[#c1440e] transition-colors" />
        </Link>
        <Link to="/admin/orders" className="group bg-[#fff8f0] border border-[#e8ddd0] rounded-2xl p-6 hover:shadow-md transition-all flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#2d6a4f]/10 flex items-center justify-center">
              <ShoppingBag className="h-6 w-6 text-[#2d6a4f]" />
            </div>
            <div>
              <h3 className="font-bold text-[#2d1b0e]">View Orders</h3>
              <p className="text-sm text-muted-foreground">Track and manage customer orders</p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-[#2d6a4f] transition-colors" />
        </Link>
      </div>
    </div>
  )
}
