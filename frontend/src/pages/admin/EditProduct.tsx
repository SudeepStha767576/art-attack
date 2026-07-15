import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { api, ApiError } from '@/lib/api'
import { toast } from 'sonner'
import type { Category, Product } from '@/types'
import { ChevronLeft, ImagePlus } from 'lucide-react'

export default function EditProduct() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ name: '', category_id: '', description: '', price: '', quantity: '' })
  const [currentImage, setCurrentImage] = useState<string | null>(null)
  const [image, setImage] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([
      api<{ categories: Category[] }>('/categories'),
      api<{ products: Product[] }>('/admin/products'),
    ]).then(([catData, prodData]) => {
      setCategories(catData.categories)
      const product = prodData.products.find((p) => String(p.id) === String(id))
      if (product) {
        setForm({
          name: product.name,
          category_id: String(product.category_id),
          description: product.description ?? '',
          price: String(product.price),
          quantity: String(product.quantity),
        })
        setCurrentImage(product.image_url)
      }
    }).finally(() => setLoading(false))
  }, [id])

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null
    setImage(file)
    if (file) {
      const reader = new FileReader()
      reader.onload = (ev) => setPreview((ev.target?.result as string) ?? null)
      reader.readAsDataURL(file)
    } else {
      setPreview(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const fd = new FormData()
      fd.append('name', form.name)
      fd.append('category_id', form.category_id)
      fd.append('description', form.description)
      fd.append('price', form.price)
      fd.append('quantity', form.quantity)
      if (image) fd.append('image', image)

      await api(`/admin/products/${id}`, { method: 'POST', body: fd })
      toast.success('Product updated!')
      navigate('/admin/products')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Failed to update')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="max-w-2xl mx-auto px-6 py-12"><Skeleton className="h-96" /></div>

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <Link to="/admin/products" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-[#c1440e] mb-6 transition-colors">
        <ChevronLeft className="h-4 w-4" /> Products
      </Link>

      <div className="bg-[#fff8f0] border border-[#e8ddd0] rounded-2xl p-8">
        <h1 className="text-2xl font-bold mb-6 text-[#2d1b0e]">Edit Product</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            <div><Label className="text-xs uppercase tracking-wider text-[#8a7560]">Product Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 border-[#e8ddd0]" required /></div>
            <div>
              <Label className="text-xs uppercase tracking-wider text-[#8a7560]">Category</Label>
              <Select value={form.category_id} onValueChange={(v) => setForm({ ...form, category_id: v ?? '' })}>
                <SelectTrigger className="mt-1 border-[#e8ddd0]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div><Label className="text-xs uppercase tracking-wider text-[#8a7560]">Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="mt-1 border-[#e8ddd0]" /></div>

          <div className="grid grid-cols-2 gap-4">
            <div><Label className="text-xs uppercase tracking-wider text-[#8a7560]">Price (NPR)</Label><Input type="number" step="0.01" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="mt-1 border-[#e8ddd0]" required /></div>
            <div><Label className="text-xs uppercase tracking-wider text-[#8a7560]">Stock Qty</Label><Input type="number" min="0" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} className="mt-1 border-[#e8ddd0]" required /></div>
          </div>

          <div>
            <Label className="text-xs uppercase tracking-wider text-[#8a7560]">Product Image (leave empty to keep current)</Label>
            <div className="mt-1 border-2 border-dashed border-[#d4c4b0] rounded-2xl p-8 text-center hover:border-[#c1440e]/40 transition-colors cursor-pointer bg-white/50" onClick={() => document.getElementById('img-input')?.click()}>
              {(preview || currentImage) ? (
                <img src={preview ?? currentImage!} alt="Preview" className="mx-auto w-44 h-44 object-contain rounded-lg" />
              ) : (
                <div className="text-muted-foreground">
                  <ImagePlus className="h-10 w-10 mx-auto mb-3 text-[#d4c4b0]" />
                  <p className="text-sm font-medium">Drop an image or click to browse</p>
                </div>
              )}
            </div>
            <Input id="img-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImage} className="hidden" />
          </div>

          <Button type="submit" disabled={saving} className="w-full h-11 bg-[#c1440e] hover:bg-[#a93a0c] text-white font-semibold">
            {saving ? 'Updating...' : 'Update Product'}
          </Button>
        </form>
      </div>
    </div>
  )
}
