import { useState, useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { LogOut, Wallet, Settings, User, ArrowLeftRight } from 'lucide-react'
import { AnimatedLogo } from '@/components/logo/AnimatedLogo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'

export function Account() {
  const { user, transactions, loading, logout, updateProfile, updateSettings } = useAuth()
  const { t, language, setLanguage, dir } = useLanguage()
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [company, setCompany] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (user) {
      setFullName(user.fullName)
      setPhone(user.phone || '')
      setCompany(user.company || '')
    }
  }, [user])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  const handleSaveProfile = async () => {
    setSaving(true)
    try {
      await updateProfile({ fullName, phone, company })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen section-padding py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <AnimatedLogo size="sm" showSubtitle={false} interactive={false} />
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm text-muted-foreground hover:text-gold transition-colors">
              {t.fieldDetail.back}
            </Link>
            <Button variant="ghost" size="sm" onClick={logout}>
              <LogOut size={16} />
              {t.account.logout}
            </Button>
          </div>
        </div>

        <h1 className="text-3xl font-semibold mb-8" dir={dir}>{t.account.title}</h1>

        <Tabs defaultValue="settings">
          <TabsList className="mb-8">
            <TabsTrigger value="settings" className="gap-2">
              <Settings size={14} />
              {t.account.settings}
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2">
              <User size={14} />
              {t.account.profile}
            </TabsTrigger>
            <TabsTrigger value="wallet" className="gap-2">
              <Wallet size={14} />
              {t.account.wallet}
            </TabsTrigger>
            <TabsTrigger value="transactions" className="gap-2">
              <ArrowLeftRight size={14} />
              {t.account.transactions}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle dir={dir}>{t.account.settings}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <Label>{t.account.language}</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                  >
                    {language === 'en' ? 'العربية' : 'English'}
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <Label>{t.account.theme}</Label>
                  <span className="text-sm text-gold">Premium Light</span>
                </div>
                <div className="flex items-center justify-between">
                  <Label>{t.account.notifications}</Label>
                  <Switch
                    checked={user.settings.notifications}
                    onCheckedChange={(checked) => updateSettings({ notifications: checked })}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle dir={dir}>{t.account.profile}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>{t.account.fullName}</Label>
                  <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>{t.account.email}</Label>
                  <Input value={user.email} disabled />
                </div>
                <div className="space-y-2">
                  <Label>{t.account.phone}</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>{t.account.company}</Label>
                  <Input value={company} onChange={(e) => setCompany(e.target.value)} />
                </div>
                <Button variant="gold" onClick={handleSaveProfile} disabled={saving}>
                  {t.account.save}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="wallet">
            <div className="grid sm:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm text-muted-foreground">{t.account.balance}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-gold-gradient">
                    ${user.balance.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm text-muted-foreground">{t.account.credits}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-gold-gradient">
                    {user.credits.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <CardTitle dir={dir}>{t.account.transactions}</CardTitle>
              </CardHeader>
              <CardContent>
                {transactions.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8" dir={dir}>
                    {t.account.noTransactions}
                  </p>
                ) : (
                  <div className="space-y-4">
                    {transactions.map((tx) => (
                      <div key={tx.id} className="premium-card p-4 flex justify-between items-start">
                        <div>
                          <p className="font-medium">{tx.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {tx.dealRef && `Deal: ${tx.dealRef}`}
                            {tx.contractRef && ` · Contract: ${tx.contractRef}`}
                            {tx.businessUnit && ` · ${tx.businessUnit}`}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(tx.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-end">
                          <p className={`font-semibold ${tx.amount >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                            {tx.amount >= 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString()}
                          </p>
                          <span className="text-xs text-muted-foreground">{tx.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
