import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { ApiError } from '@/lib/api'
import { toast } from 'sonner'
import { Brush, Sparkles } from 'lucide-react'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const user = await login(username, password)
      toast.success('Login successful!')
      navigate(user.role === 'admin' ? '/admin' : '/')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Login failed')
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
          <h2 className="text-3xl font-bold mb-3">Welcome to ArtAttack</h2>
          <p className="text-white/80 text-lg">Where every brushstroke tells a story</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 mb-8">
            <Sparkles className="h-5 w-5 text-[#c1440e]" />
            <span className="text-sm font-medium text-[#c1440e] uppercase tracking-widest">Sign In</span>
          </div>
          <h1 className="text-3xl font-bold text-[#2d1b0e] mb-2">Welcome back</h1>
          <p className="text-muted-foreground mb-8">Enter your credentials to continue</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label className="text-xs uppercase tracking-wider text-[#8a7560]">Username</Label>
              <Input value={username} onChange={(e) => setUsername(e.target.value)} className="mt-1 border-[#e8ddd0] focus:border-[#c1440e] rounded-lg h-11" required />
            </div>
            <div>
              <Label className="text-xs uppercase tracking-wider text-[#8a7560]">Password</Label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 border-[#e8ddd0] focus:border-[#c1440e] rounded-lg h-11" required />
            </div>
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-xs text-[#c1440e] hover:underline">Forgot password?</Link>
            </div>
            <Button type="submit" className="w-full h-11 bg-[#c1440e] hover:bg-[#a93a0c] text-white font-semibold text-sm" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-[#e8ddd0] text-center">
            <p className="text-sm text-muted-foreground">New here? <Link to="/signup" className="text-[#c1440e] font-medium hover:underline">Create an account</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}
