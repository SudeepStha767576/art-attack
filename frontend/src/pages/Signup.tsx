import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { ApiError } from '@/lib/api'
import { toast } from 'sonner'
import { Brush, Sparkles } from 'lucide-react'

export default function Signup() {
  const [form, setForm] = useState({ full_name: '', username: '', email: '', phone: '', dob: '', address: '', password: '', confirm_password: '' })
  const [loading, setLoading] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await signup(form)
      toast.success('Account created! Please log in.')
      navigate('/login')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex">
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-[#c1440e] via-[#d4622a] to-[#e8944a] items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '60px 60px, 40px 40px' }} />
        <div className="text-center text-white z-10 px-12">
          <Brush className="h-16 w-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl font-bold mb-3">Join ArtAttack</h2>
          <p className="text-white/80 text-lg">Start your creative journey today</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="h-5 w-5 text-[#c1440e]" />
            <span className="text-sm font-medium text-[#c1440e] uppercase tracking-widest">Sign Up</span>
          </div>
          <h1 className="text-3xl font-bold text-[#2d1b0e] mb-2">Create Account</h1>
          <p className="text-muted-foreground mb-6">Fill in your details to get started</p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-xs uppercase tracking-wider text-[#8a7560]">Full Name</Label><Input value={form.full_name} onChange={update('full_name')} className="mt-1 border-[#e8ddd0] rounded-lg" required /></div>
              <div><Label className="text-xs uppercase tracking-wider text-[#8a7560]">Username</Label><Input value={form.username} onChange={update('username')} className="mt-1 border-[#e8ddd0] rounded-lg" required /></div>
            </div>
            <div><Label className="text-xs uppercase tracking-wider text-[#8a7560]">Email</Label><Input type="email" value={form.email} onChange={update('email')} className="mt-1 border-[#e8ddd0] rounded-lg" required /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-xs uppercase tracking-wider text-[#8a7560]">Phone</Label><Input value={form.phone} onChange={update('phone')} placeholder="98XXXXXXXX" className="mt-1 border-[#e8ddd0] rounded-lg" required /></div>
              <div><Label className="text-xs uppercase tracking-wider text-[#8a7560]">Date of Birth</Label><Input type="date" value={form.dob} onChange={update('dob')} className="mt-1 border-[#e8ddd0] rounded-lg" required /></div>
            </div>
            <div><Label className="text-xs uppercase tracking-wider text-[#8a7560]">Address</Label><Input value={form.address} onChange={update('address')} placeholder="City, District" className="mt-1 border-[#e8ddd0] rounded-lg" required /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-xs uppercase tracking-wider text-[#8a7560]">Password</Label><Input type="password" value={form.password} onChange={update('password')} className="mt-1 border-[#e8ddd0] rounded-lg" required minLength={6} /></div>
              <div><Label className="text-xs uppercase tracking-wider text-[#8a7560]">Confirm</Label><Input type="password" value={form.confirm_password} onChange={update('confirm_password')} className="mt-1 border-[#e8ddd0] rounded-lg" required minLength={6} /></div>
            </div>
            <Button type="submit" className="w-full h-11 bg-[#c1440e] hover:bg-[#a93a0c] text-white font-semibold text-sm mt-2" disabled={loading}>
              {loading ? 'Creating...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#e8ddd0] text-center">
            <p className="text-sm text-muted-foreground">Already have an account? <Link to="/login" className="text-[#c1440e] font-medium hover:underline">Sign in</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}
