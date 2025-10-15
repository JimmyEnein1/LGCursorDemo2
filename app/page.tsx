'use client';

import { useState } from 'react';
import Link from 'next/link';
import { campaigns } from '@/lib/data';
import Carousel from '@/components/Carousel';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/campaigns?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  // Filter campaigns for carousels
  const trendingCampaigns = campaigns.filter((c) => c.trending).slice(0, 6);
  const spotlightCampaigns = campaigns.filter((c) => c.featured).slice(0, 6);
  const curatedCampaigns = campaigns.slice(0, 6);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('/images/Logos/Gemini_Generated_Image_sxmkrpsxmkrpsxmk.png')" 
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Content */}
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6 text-white font-bold text-5xl md:text-6xl leading-tight tracking-tight">
              Empower Change Through Compassionate Giving
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of donors supporting life-changing campaigns across the globe.
              Every contribution brings hope and transforms lives.
            </p>
            <Link href="/campaigns" className="button-primary inline-block">
              Explore Campaigns
            </Link>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="py-8 bg-surface shadow-sm sticky top-0 z-10">
        <div className="container-custom">
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for campaigns, causes, or locations..."
                className="w-full px-6 py-4 pr-12 rounded-full border-2 border-divider focus:border-primary focus:outline-none text-base font-body"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center bg-primary text-white hover:bg-primary-dark transition-colors"
                aria-label="Search"
              >
                🔍
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-12 bg-accent-purple">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-primary">
                15K+
              </div>
              <div className="text-sm md:text-base font-medium text-muted-text">
                Generous Donors
              </div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-primary">
                450+
              </div>
              <div className="text-sm md:text-base font-medium text-muted-text">
                Active Campaigns
              </div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-primary">
                $3.2M+
              </div>
              <div className="text-sm md:text-base font-medium text-muted-text">
                Funds Raised
              </div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-primary">
                65+
              </div>
              <div className="text-sm md:text-base font-medium text-muted-text">
                Countries Served
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carousels */}
      <section className="py-16">
        <div className="container-custom">
          {/* Trending */}
          <Carousel title="🔥 Trending Now" campaigns={trendingCampaigns} />

          {/* Spotlight */}
          <Carousel title="✨ Spotlight Campaigns" campaigns={spotlightCampaigns} />

          {/* Curated */}
          <Carousel title="💡 Curated For You" campaigns={curatedCampaigns} />
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-accent-pink">
        <div className="container-custom text-center">
          <h2 className="mb-4 font-bold text-4xl md:text-5xl">Ready to Make a Difference?</h2>
          <p className="text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto text-muted-text">
            Browse all campaigns and find a cause that speaks to your heart.
            Your support can change lives.
          </p>
          <Link href="/campaigns" className="button-primary">
            View All Campaigns
          </Link>
        </div>
      </section>
    </main>
  );
}
