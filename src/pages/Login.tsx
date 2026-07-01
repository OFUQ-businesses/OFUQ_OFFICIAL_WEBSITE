import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatedLogo } from '@/components/logo/AnimatedLogo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'

export function Login() {
  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, register } = useAuth()
  const { t, dir } = useLanguage()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (isRegister) {
        await register(email, password, fullName)
      } else {
        await login(email, password)
      }
      navigate('/account')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center section-padding geometric-pattern">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <AnimatedLogo size="sm" showSubtitle={false} interactive={false} className="mx-auto mb-4" />
          <CardTitle dir={dir}>{t.login.welcome}</CardTitle>
          <CardDescription dir={dir}>{t.login.subtitle}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div className="space-y-2">
                <Label htmlFor="fullName">{t.account.fullName}</Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">{t.account.email}</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t.account.password}</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <Button type="submit" className="w-full" variant="gold" disabled={loading}>
              {loading ? '...' : isRegister ? t.account.register : t.account.login}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-gold hover:underline"
            >
              {isRegister ? t.account.login : t.account.register}
            </button>
            <span className="mx-2">·</span>
            <Link to="/" className="hover:text-gold transition-colors">
              {t.fieldDetail.back}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
