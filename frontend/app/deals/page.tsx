'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { api } from '@/lib/api'
import { Search, Filter, Lock, Unlock, ChevronRight } from 'lucide-react'
import Image from 'next/image'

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
}

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([])
  const [filteredDeals, setFilteredDeals] = useState<Deal[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedAccessLevel, setSelectedAccessLevel] = useState('all')

  useEffect(() => {
    fetchDeals()
    fetchCategories()
  }, [])

  useEffect(() => {
    filterDeals()
  }, [deals, searchQuery, selectedCategory, selectedAccessLevel])

  const fetchDeals = async () => {
    try {
      const response = await api.get('/deals')
      setDeals(response.data.deals)
      setFilteredDeals(response.data.deals)
    } catch (error) {
      console.error('Failed to fetch deals:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await api.get('/deals/meta/categories')
      setCategories(response.data.categories)
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  }

  const filterDeals = () => {
    let filtered = [...deals]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        deal =>
          deal.title.toLowerCase().includes(query) ||
          deal.description.toLowerCase().includes(query) ||
          deal.partner.toLowerCase().includes(query) ||
          deal.category.toLowerCase().includes(query)
      )
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(deal => deal.category === selectedCategory)
    }

    // Access level filter
    if (selectedAccessLevel !== 'all') {
      filtered = filtered.filter(deal => deal.accessLevel === selectedAccessLevel)
    }

    setFilteredDeals(filtered)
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

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Available Deals
          </h1>
          <p className="text-xl text-gray-600">
            Discover exclusive benefits for your startup
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 space-y-4"
        >
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search deals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Category and Access Level Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <select
              value={selectedAccessLevel}
              onChange={(e) => setSelectedAccessLevel(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Access Levels</option>
              <option value="public">Public</option>
              <option value="locked">Locked (Verified Only)</option>
            </select>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6 text-gray-600"
        >
          Showing {filteredDeals.length} {filteredDeals.length === 1 ? 'deal' : 'deals'}
        </motion.div>

        {/* Deals Grid */}
        <AnimatePresence mode="wait">
          {filteredDeals.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12"
            >
              <p className="text-xl text-gray-500">No deals found matching your criteria</p>
            </motion.div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDeals.map((deal, index) => (
                <motion.div
                  key={deal.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <Link href={`/deals/${deal.id}`}>
                    <div className="relative h-48 bg-gradient-to-br from-primary-400 to-primary-600">
                      {deal.imageUrl && (
                        <Image
                          src={deal.imageUrl}
                          alt={deal.title}
                          fill
                          className="object-cover"
                        />
                      )}
                      {deal.accessLevel === 'locked' && (
                        <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full flex items-center gap-2 text-sm font-semibold">
                          <Lock className="w-4 h-4" />
                          Locked
                        </div>
                      )}
                      {deal.accessLevel === 'public' && (
                        <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full flex items-center gap-2 text-sm font-semibold">
                          <Unlock className="w-4 h-4" />
                          Available
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{deal.title}</h3>
                      </div>
                      <p className="text-sm text-primary-600 font-medium mb-2">{deal.partner}</p>
                      <p className="text-gray-600 mb-4 line-clamp-2">{deal.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">{deal.category}</span>
                        <span className="text-lg font-bold text-primary-600">{deal.discount}</span>
                      </div>
                      <div className="mt-4 flex items-center text-primary-600 font-medium">
                        View Details
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
