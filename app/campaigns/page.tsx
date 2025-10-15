'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import CampaignCard from '@/components/CampaignCard';
import { campaigns, categories, countries, sortOptions } from '@/lib/data';

export default function CampaignsList() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedCountry, setSelectedCountry] = useState('All Countries');
  const [zakatOnly, setZakatOnly] = useState(false);
  const [sortBy, setSortBy] = useState('trending');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  useEffect(() => {
    const search = searchParams.get('search');
    if (search) {
      setSearchQuery(search);
    }
  }, [searchParams]);

  // Filter campaigns
  let filteredCampaigns = campaigns.filter((campaign) => {
    const matchesCategory =
      selectedCategory === 'All Categories' || campaign.category === selectedCategory;
    const matchesCountry =
      selectedCountry === 'All Countries' || campaign.country === selectedCountry;
    const matchesZakat = !zakatOnly || campaign.zakatVerified;
    const matchesSearch =
      !searchQuery ||
      campaign.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.country.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesCountry && matchesZakat && matchesSearch;
  });

  // Sort campaigns
  filteredCampaigns = [...filteredCampaigns].sort((a, b) => {
    switch (sortBy) {
      case 'trending':
        return (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
      case 'ending_soon':
        return a.daysLeft - b.daysLeft;
      case 'newest':
        return b.id - a.id;
      case 'most_funded':
        return b.raised - a.raised;
      default:
        return 0;
    }
  });

  // Pagination
  const totalPages = Math.ceil(filteredCampaigns.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCampaigns = filteredCampaigns.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen py-8 bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-4 font-bold text-5xl md:text-6xl text-text">Browse Campaigns</h1>
          <p className="text-lg md:text-xl leading-relaxed text-muted-text">
            Discover and support causes that matter to you
          </p>
        </div>

        {/* Filters */}
        <div className="bg-surface rounded-card p-l shadow-card mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-text">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-2 border border-divider rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-body"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Country Filter */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-text">Country</label>
              <select
                value={selectedCountry}
                onChange={(e) => {
                  setSelectedCountry(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-2 border border-divider rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-body"
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-text">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-2 border border-divider rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-body"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Zakat Filter */}
            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={zakatOnly}
                  onChange={(e) => {
                    setZakatOnly(e.target.checked);
                    setCurrentPage(1);
                  }}
                  className="w-5 h-5 rounded accent-primary"
                />
                <span className="text-sm font-semibold text-text">Zakat Verified Only</span>
              </label>
            </div>
          </div>

          {/* Active Filters Summary */}
          {(selectedCategory !== 'All Categories' ||
            selectedCountry !== 'All Countries' ||
            zakatOnly ||
            searchQuery) && (
            <div className="mt-4 pt-4 border-t border-divider">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-sm font-semibold text-text">Active Filters:</span>
                {selectedCategory !== 'All Categories' && (
                  <span className="px-3 py-1 rounded-full text-xs bg-gray-100 text-text">
                    {selectedCategory}
                  </span>
                )}
                {selectedCountry !== 'All Countries' && (
                  <span className="px-3 py-1 rounded-full text-xs bg-gray-100 text-text">
                    {selectedCountry}
                  </span>
                )}
                {zakatOnly && (
                  <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-700 font-medium">
                    Zakat Verified
                  </span>
                )}
                {searchQuery && (
                  <span className="px-3 py-1 rounded-full text-xs bg-gray-100 text-text">
                    Search: "{searchQuery}"
                  </span>
                )}
                <button
                  onClick={() => {
                    setSelectedCategory('All Categories');
                    setSelectedCountry('All Countries');
                    setZakatOnly(false);
                    setSearchQuery('');
                    setCurrentPage(1);
                  }}
                  className="text-xs font-semibold ml-2 text-primary hover:text-primary-dark transition-colors"
                >
                  Clear All
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-base font-medium text-text">
            Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredCampaigns.length)} of{' '}
            {filteredCampaigns.length} campaigns
          </p>
        </div>

        {/* Campaign Grid */}
        {paginatedCampaigns.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {paginatedCampaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="mb-2 font-bold text-3xl text-text">No campaigns found</h3>
            <p className="text-base text-muted-text">
              Try adjusting your filters or search query
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                currentPage === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-surface text-gray-700 hover:bg-gray-50 shadow-card'
              }`}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
                  currentPage === page
                    ? 'bg-primary text-white'
                    : 'bg-surface text-gray-700 hover:bg-gray-50 shadow-card'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                currentPage === totalPages
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-surface text-gray-700 hover:bg-gray-50 shadow-card'
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
