'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { api } from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'
import { Lock, CheckCircle, XCircle, ArrowLeft, Sparkles } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface Deal {
  id: string
  title: string
  description: string
  category: string
  partner: string
  discount: string
  accessLevel: string
  imageUrl: string
  eligibility: string
  terms: string
}

export default function DealDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const { user, verifyUser } = useAuth()
  const [deal, setDeal] = useState<Deal | null>(null)
  const [loading, setLoading] = useState(true)
  const [claiming, setClaiming] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    fetchDeal()
  }, [params.id])

  const fetchDeal = async () => {
    try {
      const response = await api.get(`/deals/${params.id}`)
      setDeal(response.data.deal)
    } catch (error) {
      console.error('Failed to fetch deal:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleClaim = async () => {
    if (!user) {
      router.push('/login')
      return
    }

    if (deal?.accessLevel === 'locked' && !user.isVerified) {
      setMessage({
        type: 'error',
        text: 'This deal requires verification. Please verify your account first.',
      })
      return
    }

    setClaiming(true)
    setMessage(null)

    try {
      await api.post('/claims', { dealId: deal?.id })
      setMessage({
        type: 'success',
        text: 'Deal claimed successfully! Check your dashboard for details.',
      })
      setTimeout(() => {
        router.push('/dashboard')
      }, 2000)
    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to claim deal. Please try again.',
      })
    } finally {
      setClaiming(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  if (!deal) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Deal not found</h2>
          <Link href="/deals">
            <button className="text-primary-600 hover:text-primary-700">
              Back to Deals
            </button>
          </Link>
        </div>
      </div>
    )
  }

  const canClaim = user && (deal.accessLevel === 'public' || (deal.accessLevel === 'locked' && user.isVerified))

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Deals
        </motion.button>

        {/* Deal Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Image */}
          <div className="relative h-64 md:h-96 bg-gradient-to-br from-primary-400 to-primary-600">
            {deal.imageUrl && (
              <Image
                src={deal.imageUrl}
                alt={deal.title}
                fill
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 bg-black/30"></div>
            {deal.accessLevel === 'locked' && (
              <div className="absolute top-6 right-6 bg-yellow-500 text-white px-4 py-2 rounded-full flex items-center gap-2 font-semibold">
                <Lock className="w-5 h-5" />
                Verification Required
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                  {deal.category}
                </span>
                <span className="text-gray-500">by {deal.partner}</span>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{deal.title}</h1>
              <div className="text-3xl font-bold text-primary-600 mb-6">{deal.discount}</div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Description</h2>
              <p className="text-gray-700 leading-relaxed">{deal.description}</p>
            </div>

            {/* Eligibility */}
            <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                Eligibility
              </h3>
              <p className="text-gray-700">{deal.eligibility}</p>
            </div>

            {/* Terms */}
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-2">Terms & Conditions</h3>
              <p className="text-gray-700">{deal.terms}</p>
            </div>

            {/* Message */}
            {message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
                  message.type === 'success'
                    ? 'bg-green-50 border border-green-200 text-green-800'
                    : 'bg-red-50 border border-red-200 text-red-800'
                }`}
              >
                {message.type === 'success' ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <XCircle className="w-5 h-5" />
                )}
                <span>{message.text}</span>
              </motion.div>
            )}

            {/* Claim Button */}
            <div className="pt-6 border-t border-gray-200">
              {!user ? (
                <div className="text-center">
                  <p className="text-gray-600 mb-4">Please log in to claim this deal</p>
                  <Link href="/login">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full md:w-auto px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                    >
                      Log In to Claim
                    </motion.button>
                  </Link>
                </div>
              ) : !canClaim ? (
                <div className="text-center">
                  <p className="text-gray-600 mb-4">
                    This deal requires verification. Please verify your account first.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={async () => {
                      try {
                        const { verifyUser } = useAuth()
                        await verifyUser()
                        setMessage({
                          type: 'success',
                          text: 'Account verified successfully! You can now claim this deal.',
                        })
                        // Refresh the page to update UI
                        setTimeout(() => {
                          window.location.reload()
                        }, 1500)
                      } catch (error: any) {
                        setMessage({
                          type: 'error',
                          text: error.response?.data?.message || 'Failed to verify account. Please try again.',
                        })
                      }
                    }}
                    className="px-8 py-4 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-colors"
                  >
                    Verify Account
                  </motion.button>
                </div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleClaim}
                  disabled={claiming}
                  className="w-full md:w-auto px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {claiming ? 'Claiming...' : 'Claim This Deal'}
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
