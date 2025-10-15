'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function CreateCampaign() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Emergency Relief',
    country: 'Palestine',
    goal: '',
    duration: '30',
    zakatEligible: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Campaign created successfully! (This is a demo)')
    console.log('Campaign data:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value
    setFormData({
      ...formData,
      [e.target.name]: value
    })
  }

  return (
    <main className="min-h-screen py-8">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="mb-4">Start Your Campaign</h1>
            <p className="text-large" style={{ color: 'var(--color-muted-text)' }}>
              Share your cause with the world and get the support you need
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="card">
            {/* Campaign Title */}
            <div className="mb-6">
              <label htmlFor="title" className="block text-base font-semibold mb-2">
                Campaign Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                style={{
                  borderColor: 'var(--color-divider)',
                }}
                placeholder="Give your campaign a clear, compelling title"
                required
              />
              <p className="text-extra-small mt-1" style={{ color: 'var(--color-muted-text)' }}>
                Keep it short and descriptive (max 80 characters)
              </p>
            </div>

            {/* Description */}
            <div className="mb-6">
              <label htmlFor="description" className="block text-base font-semibold mb-2">
                Short Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                style={{
                  borderColor: 'var(--color-divider)',
                }}
                placeholder="Briefly describe what your campaign is about"
                required
              />
              <p className="text-extra-small mt-1" style={{ color: 'var(--color-muted-text)' }}>
                This will appear in campaign cards (max 160 characters)
              </p>
            </div>

            {/* Category & Country */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="category" className="block text-base font-semibold mb-2">
                  Category *
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                  style={{
                    borderColor: 'var(--color-divider)',
                  }}
                >
                  <option value="Emergency Relief">Emergency Relief</option>
                  <option value="Water & Sanitation">Water & Sanitation</option>
                  <option value="Education">Education</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Women Empowerment">Women Empowerment</option>
                  <option value="Food Security">Food Security</option>
                </select>
              </div>

              <div>
                <label htmlFor="country" className="block text-base font-semibold mb-2">
                  Country *
                </label>
                <select
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                  style={{
                    borderColor: 'var(--color-divider)',
                  }}
                >
                  <option value="Palestine">Palestine</option>
                  <option value="Kenya">Kenya</option>
                  <option value="Syria">Syria</option>
                  <option value="Bangladesh">Bangladesh</option>
                  <option value="Turkey">Turkey</option>
                  <option value="Afghanistan">Afghanistan</option>
                  <option value="Yemen">Yemen</option>
                  <option value="Pakistan">Pakistan</option>
                </select>
              </div>
            </div>

            {/* Goal & Duration */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="goal" className="block text-base font-semibold mb-2">
                  Funding Goal (USD) *
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                  <input
                    type="number"
                    id="goal"
                    name="goal"
                    value={formData.goal}
                    onChange={handleChange}
                    className="w-full pl-8 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: 'var(--color-divider)',
                    }}
                    placeholder="10000"
                    min="100"
                    required
                  />
                </div>
                <p className="text-extra-small mt-1" style={{ color: 'var(--color-muted-text)' }}>
                  Minimum $100
                </p>
              </div>

              <div>
                <label htmlFor="duration" className="block text-base font-semibold mb-2">
                  Campaign Duration *
                </label>
                <select
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                  style={{
                    borderColor: 'var(--color-divider)',
                  }}
                >
                  <option value="15">15 days</option>
                  <option value="30">30 days</option>
                  <option value="45">45 days</option>
                  <option value="60">60 days</option>
                </select>
              </div>
            </div>

            {/* Zakat Eligible */}
            <div className="mb-8">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="zakatEligible"
                  checked={formData.zakatEligible}
                  onChange={handleChange}
                  className="w-5 h-5 mt-1 rounded"
                  style={{ accentColor: 'var(--color-primary)' }}
                />
                <div>
                  <div className="text-base font-semibold mb-1">Zakat Eligible</div>
                  <p className="text-small" style={{ color: 'var(--color-muted-text)' }}>
                    Check this if your campaign qualifies for Zakat donations. This will be verified by our team.
                  </p>
                </div>
              </label>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Link href="/campaigns" className="button-secondary flex-1 text-center">
                Cancel
              </Link>
              <button
                type="submit"
                className="button-primary flex-1"
              >
                Create Campaign
              </button>
            </div>
          </form>

          {/* Info Box */}
          <div className="mt-8 p-6 rounded-2xl" style={{ background: 'var(--color-accent-purple)' }}>
            <h6 className="mb-3">📋 What happens next?</h6>
            <ul className="space-y-2 text-small" style={{ color: 'var(--color-muted-text)' }}>
              <li>• Our team will review your campaign within 24-48 hours</li>
              <li>• You'll receive an email once your campaign is approved</li>
              <li>• You can then add more details, images, and start sharing</li>
              <li>• Funds will be transferred to you upon reaching milestones</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}

