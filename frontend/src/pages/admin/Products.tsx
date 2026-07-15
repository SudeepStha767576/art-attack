import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { api, formatPrice } from '@/lib/api'
import { toast } from 'sonner'
import type { Product } from '@/types'
import { Plus, Pencil, Paintbrush, MoreVertical } from 'lucide-react'

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  const fetchProducts = () => {
    api<{ products: Product[] }>('/admin/products')
      .then((data) => setProducts(data.products))
      .finally(() => setLoading(false))
  }

  useEffect(fetchProducts, [])

  const handleToggle = async (id: number) => {
    try {
      const data = await api<{ is_active: number }>(`/admin/products/${id}/toggle`, { method: 'PATCH' })
      setProducts((prev) => prev.map((p) => p.id === id ? { ...p, is_active: data.is_active } : p))
      toast.success('Product status updated')
    } catch {
      toast.error('Failed to update')
    }
  }

  if (loading) return <div className="max-w-6xl mx-auto px-6 py-12"><Skeleton className="h-96" /></div>

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#2d1b0e]">Products</h1>
          <p className="text-sm text-muted-foreground">{products.length} items in inventory</p>
        </div>
        <Link to="/admin/products/add">
          <Button className="bg-[#c1440e] hover:bg-[#a93a0c] text-white font-semibold gap-1">
            <Plus className="h-4 w-4" /> Add Product
          </Button>
        </Link>
      </div>

      {products.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((p) => (
            <div key={p.id} className="bg-[#fff8f0] border border-[#e8ddd0] rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
              <div className="h-36 bg-[#f3ebe0] flex items-center justify-center overflow-hidden">
                {p.image_url ? (
                  <img src={p.image_url} alt="" className="w-full h-full object-contain p-4" />
                ) : (
                  <Paintbrush className="h-10 w-10 text-[#d4c4b0]" />
                )}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm text-[#2d1b0e] truncate">{p.name}</h3>
                    <Badge className="text-[10px] mt-1 bg-[#f3ebe0] text-[#8a7560]">{p.category_name}</Badge>
                  </div>
                  <Badge className={`text-[10px] shrink-0 ${p.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {p.is_active ? 'Active' : 'Delisted'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div>
                    <p className="font-bold text-[#2d1b0e]">{formatPrice(p.price)}</p>
                    <p className="text-xs text-muted-foreground">Stock: {p.quantity}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Link to={`/admin/products/edit/${p.id}`}>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:text-[#c1440e]"><Pencil className="h-3.5 w-3.5" /></Button>
                    </Link>
                    <AlertDialog>
                      <AlertDialogTrigger>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><MoreVertical className="h-3.5 w-3.5" /></Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>{p.is_active ? 'Delist' : 'Relist'} Product?</AlertDialogTitle>
                          <AlertDialogDescription>
                            {p.is_active ? 'This product will be hidden from the shop.' : 'This product will be visible in the shop again.'}
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleToggle(p.id)} className="bg-[#c1440e] hover:bg-[#a93a0c] text-white">Confirm</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-[#fff8f0] border border-[#e8ddd0] rounded-2xl">
          <Paintbrush className="h-12 w-12 mx-auto mb-4 text-[#d4c4b0]" />
          <p className="text-lg text-muted-foreground mb-4">No products yet.</p>
          <Link to="/admin/products/add"><Button className="bg-[#c1440e] hover:bg-[#a93a0c] text-white font-semibold">Add Product</Button></Link>
        </div>
      )}
    </div>
  )
}
