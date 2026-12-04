import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { usePremium } from '../hooks/usePremium'
import { useSEO } from '../hooks/useSEO'
import { useNotifications } from '../hooks/useNotifications'
import { useFavorites, useDivinations } from '../hooks/useRunes'
import { supabase } from '../lib/supabase'
import { useToast } from '../hooks/useToast'
import { ProfileLoginPrompt, ProfileSkeleton } from '../components/profile/ProfileStates'
import { ProfileHeader, ProfileStatsGrid, StreakBanner } from '../components/profile/ProfileOverview'
import { SubscriptionSection } from '../components/profile/SubscriptionSection'
import { AchievementsSection } from '../components/profile/AchievementsSection'
import { NotificationSettings } from '../components/profile/NotificationSettings'
import { RecentDivinations } from '../components/profile/RecentDivinations'
import { AccountActions } from '../components/profile/AccountActions'
import { DeleteAccountModal } from '../components/profile/DeleteAccountModal'
import {
  DELETE_CONFIRM_WORD,
  EMPTY_PROFILE_STATS,
  calculateStreak,
  type ProfileStats,
} from '../components/profile/profileData'

export function Profile() {
  useSEO({
    title: 'Profilis',
    description: 'Jūsų Runų Būrimo profilis — statistika, pasiekimai, būrimų istorija ir mėgstamos runos.',
    noindex: true,
  })
  const { user, signOut } = useAuth()
  const { isPremium, subscription, openCustomerPortal, loading: premiumLoading } = usePremium()
  const { favorites, fetchFavorites } = useFavorites()
  const { divinations, fetchDivinations } = useDivinations()
  const { supported: notifSupported, enabled: notifEnabled, permission: notifPermission, toggle: toggleNotif } = useNotifications()
  const navigate = useNavigate()
  const hasFetched = useRef(false)
  const [portalLoading, setPortalLoading] = useState(false)

  const [stats, setStats] = useState<ProfileStats>(EMPTY_PROFILE_STATS)
  const [loading, setLoading] = useState(true)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!user || hasFetched.current) return
    hasFetched.current = true

    const loadData = async () => {
      setLoading(true)
      try {
        const { data: dailyRunes } = await supabase
          .from('daily_runes')
          .select('date')
          .eq('user_id', user.id)
          .order('date', { ascending: false })

        const { count: divinationCount } = await supabase
          .from('divinations')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', user.id)

        const streak = calculateStreak(dailyRunes)

        setStats({
          totalDailyRunes: dailyRunes?.length || 0,
          totalDivinations: divinationCount || 0,
          currentStreak: streak,
        })

        await Promise.all([
          fetchFavorites(user.id),
          fetchDivinations(user.id),
        ])
      } catch {
        // Klaida tyliai ignoruojama
      }
      setLoading(false)
    }

    loadData()
  }, [user, fetchFavorites, fetchDivinations])

  const toast = useToast()

  const handleManageSubscription = async () => {
    setPortalLoading(true)
    try {
      const url = await openCustomerPortal()
      if (url) {
        window.location.href = url
      } else {
        toast.error('Nepavyko atidaryti prenumeratos valdymo')
      }
    } finally {
      setPortalLoading(false)
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut()
      toast.info('Atsijungta')
      navigate('/')
    } catch {
      toast.error('Klaida atsijungiant')
    }
  }

  const handleDeleteAccount = async () => {
    if (deleteConfirmText !== DELETE_CONFIRM_WORD) return
    if (!user) return

    // Aktyvi Stripe prenumerata pirmiausia turi būti atšaukta – kitaip mokėjimai tęstųsi ir ištrynus paskyrą
    if (subscription?.status === 'active' && subscription.stripe_subscription_id && !subscription.cancel_at_period_end) {
      toast.error('Pirmiausia atšaukite Premium prenumeratą („Valdyti prenumeratą"), tada galėsite ištrinti paskyrą.')
      setShowDeleteModal(false)
      return
    }

    setDeleting(true)
    try {
      // Serverio funkcija ištrina ir duomenis, ir pačią paskyrą (žr. supabase/premium_security.sql)
      const { error: rpcError } = await supabase.rpc('delete_my_account')

      if (rpcError) {
        const functionMissing = rpcError.code === 'PGRST202' || rpcError.message.includes('Could not find the function')
        if (!functionMissing) throw rpcError

        // Atsarginis kelias, kol funkcija neįdiegta: ištrinami bent visi vartotojo duomenys
        const results = await Promise.all(
          ['daily_runes', 'divinations', 'user_favorite_runes', 'journal_entries'].map((table) =>
            supabase.from(table).delete().eq('user_id', user.id)
          )
        )
        if (results.some((r) => r.error)) throw new Error('Nepavyko ištrinti duomenų')
      }

      // Vartotojas atjungiamas
      await signOut()

      toast.success('Paskyra ir visi duomenys ištrinti')
      navigate('/')
    } catch {
      toast.error('Klaida ištrinant paskyrą')
    } finally {
      setDeleting(false)
      setShowDeleteModal(false)
    }
  }

  if (!user) {
    return <ProfileLoginPrompt />
  }

  if (loading) {
    return <ProfileSkeleton />
  }

  return (
    <div className="px-4" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 'clamp(2rem, 5vw, 3.5rem)', paddingBottom: '6rem' }}>
      <div style={{ width: '100%', maxWidth: '672px' }}>
        <ProfileHeader email={user.email} />

        <ProfileStatsGrid stats={stats} favoritesCount={favorites.length} />

        {stats.currentStreak > 0 && (
          <StreakBanner currentStreak={stats.currentStreak} />
        )}

        <SubscriptionSection
          isPremium={isPremium}
          subscription={subscription}
          premiumLoading={premiumLoading}
          portalLoading={portalLoading}
          onManageSubscription={handleManageSubscription}
        />

        <AchievementsSection stats={stats} favoritesCount={favorites.length} />

        {notifSupported && (
          <NotificationSettings
            enabled={notifEnabled}
            permission={notifPermission}
            onToggle={toggleNotif}
          />
        )}

        <RecentDivinations divinations={divinations} />

        <AccountActions
          onSignOut={handleSignOut}
          onRequestDelete={() => setShowDeleteModal(true)}
        />

        {showDeleteModal && (
          <DeleteAccountModal
            stats={stats}
            favoritesCount={favorites.length}
            confirmText={deleteConfirmText}
            deleting={deleting}
            onConfirmTextChange={setDeleteConfirmText}
            onClose={() => setShowDeleteModal(false)}
            onCancel={() => {
              setShowDeleteModal(false)
              setDeleteConfirmText('')
            }}
            onConfirm={handleDeleteAccount}
          />
        )}
      </div>
    </div>
  )
}
