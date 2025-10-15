'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { campaigns } from '@/lib/data';

export default function CampaignDetail() {
  const params = useParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'story' | 'updates' | 'comments'>('story');
  const [donationAmount, setDonationAmount] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);

  const campaign = campaigns.find((c) => c.id === Number(params.id));

  if (!campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-4">Campaign not found</h2>
          <Link href="/campaigns" className="button-primary">
            Browse Campaigns
          </Link>
        </div>
      </div>
    );
  }

  const progress = (campaign.raised / campaign.goal) * 100;
  const progressPercent = Math.min(progress, 100);
  const presetAmounts = [25, 50, 100, 250, 500, 1000];

  const handlePresetClick = (amount: number) => {
    setSelectedPreset(amount);
    setDonationAmount(amount.toString());
  };

  const handleDonate = () => {
    alert(`Thank you for your donation of $${donationAmount}! (This is a demo)`);
  };

  const handleShare = (platform: string) => {
    alert(`Sharing on ${platform}... (This is a demo)`);
  };

  return (
    <main className="min-h-screen py-8">
      <div className="container-custom">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link href="/campaigns" className="text-small font-medium hover:underline" style={{ color: 'var(--color-primary)' }}>
            ← Back to Campaigns
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2">
            {/* Campaign Image */}
            <div className="rounded-2xl overflow-hidden mb-6">
              <img
                src={campaign.image}
                alt={campaign.title}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Campaign Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-metadata">{campaign.category}</span>
                <span className="text-metadata">•</span>
                <span className="text-metadata">{campaign.country}</span>
                {campaign.zakatVerified && (
                  <>
                    <span className="text-metadata">•</span>
                    <span className="text-extra-small font-semibold text-green-700">
                      ✓ Zakat Verified
                    </span>
                  </>
                )}
              </div>
              <h1 className="mb-4">{campaign.title}</h1>
              <p className="text-large" style={{ color: 'var(--color-muted-text)' }}>
                {campaign.description}
              </p>
            </div>

            {/* Organizer Info */}
            <div className="card mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{ background: 'var(--color-accent-purple)' }}>
                  👤
                </div>
                <div>
                  <div className="text-small font-semibold">Organized by</div>
                  <div className="text-base font-bold">{campaign.organizer}</div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="mb-6">
              <div className="flex gap-4 border-b" style={{ borderColor: 'var(--color-divider)' }}>
                <button
                  onClick={() => setActiveTab('story')}
                  className={`pb-3 px-2 font-semibold transition-colors ${
                    activeTab === 'story' ? 'border-b-2' : ''
                  }`}
                  style={{
                    borderColor: activeTab === 'story' ? 'var(--color-primary)' : 'transparent',
                    color: activeTab === 'story' ? 'var(--color-primary)' : 'var(--color-muted-text)',
                  }}
                >
                  Story
                </button>
                <button
                  onClick={() => setActiveTab('updates')}
                  className={`pb-3 px-2 font-semibold transition-colors ${
                    activeTab === 'updates' ? 'border-b-2' : ''
                  }`}
                  style={{
                    borderColor: activeTab === 'updates' ? 'var(--color-primary)' : 'transparent',
                    color: activeTab === 'updates' ? 'var(--color-primary)' : 'var(--color-muted-text)',
                  }}
                >
                  Updates ({campaign.updates.length})
                </button>
                <button
                  onClick={() => setActiveTab('comments')}
                  className={`pb-3 px-2 font-semibold transition-colors ${
                    activeTab === 'comments' ? 'border-b-2' : ''
                  }`}
                  style={{
                    borderColor: activeTab === 'comments' ? 'var(--color-primary)' : 'transparent',
                    color: activeTab === 'comments' ? 'var(--color-primary)' : 'var(--color-muted-text)',
                  }}
                >
                  Comments ({campaign.comments.length})
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="card">
              {activeTab === 'story' && (
                <div className="prose max-w-none">
                  <div className="text-base whitespace-pre-line" style={{ lineHeight: '1.75' }}>
                    {campaign.story}
                  </div>
                </div>
              )}

              {activeTab === 'updates' && (
                <div className="space-y-6">
                  {campaign.updates.length > 0 ? (
                    campaign.updates.map((update) => (
                      <div key={update.id} className="pb-6 border-b last:border-0" style={{ borderColor: 'var(--color-divider)' }}>
                        <div className="text-metadata mb-2">{new Date(update.date).toLocaleDateString()}</div>
                        <h4 className="mb-2">{update.title}</h4>
                        <p className="text-base" style={{ color: 'var(--color-muted-text)' }}>
                          {update.content}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-base" style={{ color: 'var(--color-muted-text)' }}>
                        No updates yet. Check back soon!
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'comments' && (
                <div className="space-y-6">
                  {campaign.comments.length > 0 ? (
                    campaign.comments.map((comment) => (
                      <div key={comment.id} className="pb-6 border-b last:border-0" style={{ borderColor: 'var(--color-divider)' }}>
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ background: 'var(--color-accent-pink)' }}>
                            👤
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold">{comment.author}</span>
                              {comment.amount && (
                                <span className="text-extra-small font-semibold px-2 py-1 rounded" style={{ background: 'var(--color-accent-purple)', color: 'var(--color-primary)' }}>
                                  Donated ${comment.amount}
                                </span>
                              )}
                            </div>
                            <div className="text-extra-small text-muted-text mb-2">
                              {new Date(comment.date).toLocaleDateString()}
                            </div>
                            <p className="text-base">{comment.content}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-base" style={{ color: 'var(--color-muted-text)' }}>
                        No comments yet. Be the first to support!
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Sticky Donation Panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="card">
                {/* Progress Stats */}
                <div className="mb-6">
                  <div className="text-4xl font-bold mb-2" style={{ color: 'var(--color-primary)' }}>
                    ${campaign.raised.toLocaleString()}
                  </div>
                  <div className="text-small mb-4" style={{ color: 'var(--color-muted-text)' }}>
                    raised of ${campaign.goal.toLocaleString()} goal
                  </div>
                  
                  <div className="progress-bar mb-4">
                    <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold">{campaign.backers.toLocaleString()}</div>
                      <div className="text-extra-small" style={{ color: 'var(--color-muted-text)' }}>
                        Backers
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{campaign.daysLeft}</div>
                      <div className="text-extra-small" style={{ color: 'var(--color-muted-text)' }}>
                        Days Left
                      </div>
                    </div>
                  </div>
                </div>

                {/* Preset Giving Levels */}
                <div className="mb-6">
                  <h6 className="mb-3">Select Amount</h6>
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {presetAmounts.map((amount) => (
                      <button
                        key={amount}
                        onClick={() => handlePresetClick(amount)}
                        className={`py-2 px-3 rounded-lg font-semibold text-small transition-all ${
                          selectedPreset === amount
                            ? 'text-white'
                            : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                        style={{
                          background: selectedPreset === amount ? 'var(--color-primary)' : undefined,
                        }}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>

                  {/* Custom Amount */}
                  <div>
                    <label className="block text-small font-semibold mb-2">Or enter custom amount</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                      <input
                        type="number"
                        value={donationAmount}
                        onChange={(e) => {
                          setDonationAmount(e.target.value);
                          setSelectedPreset(null);
                        }}
                        placeholder="Enter amount"
                        className="w-full pl-8 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                        style={{
                          borderColor: 'var(--color-divider)',
                        }}
                        min="1"
                      />
                    </div>
                  </div>
                </div>

                {/* Donate Button */}
                <button
                  onClick={handleDonate}
                  disabled={!donationAmount || Number(donationAmount) <= 0}
                  className="button-primary w-full mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Donate Now
                </button>

                {/* Share Buttons */}
                <div className="pt-4 border-t" style={{ borderColor: 'var(--color-divider)' }}>
                  <h6 className="mb-3">Share Campaign</h6>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleShare('Facebook')}
                      className="flex-1 py-2 px-3 rounded-lg bg-blue-600 text-white text-small font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Facebook
                    </button>
                    <button
                      onClick={() => handleShare('Twitter')}
                      className="flex-1 py-2 px-3 rounded-lg bg-sky-500 text-white text-small font-semibold hover:bg-sky-600 transition-colors"
                    >
                      Twitter
                    </button>
                    <button
                      onClick={() => handleShare('WhatsApp')}
                      className="flex-1 py-2 px-3 rounded-lg bg-green-600 text-white text-small font-semibold hover:bg-green-700 transition-colors"
                    >
                      WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

