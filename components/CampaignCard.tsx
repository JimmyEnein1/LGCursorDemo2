import Link from 'next/link';
import { Campaign } from '@/lib/data';

interface CampaignCardProps {
  campaign: Campaign;
}

export default function CampaignCard({ campaign }: CampaignCardProps) {
  const progress = (campaign.raised / campaign.goal) * 100;
  const progressPercent = Math.min(progress, 100);

  return (
    <Link href={`/campaign/${campaign.id}`}>
      <div className="bg-surface rounded-card p-l shadow-card hover:shadow-modal transition-shadow duration-200 h-full flex flex-col cursor-pointer">
        {/* Image */}
        <div className="relative -m-l mb-m h-48 overflow-hidden rounded-t-card">
          <img
            src={campaign.image}
            alt={campaign.title}
            className="w-full h-full object-cover"
          />
          {campaign.zakatVerified && (
            <div className="absolute top-m right-m bg-surface px-3 py-1 rounded-full text-xs font-semibold text-green-700 shadow-sm">
              ✓ Zakat Verified
            </div>
          )}
          {campaign.featured && (
            <div className="absolute top-m left-m bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
              Featured
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          {/* Category & Country */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-muted-text">{campaign.category}</span>
            <span className="text-xs font-medium text-muted-text">•</span>
            <span className="text-xs font-medium text-muted-text">{campaign.country}</span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold mb-2 line-clamp-2 text-text">{campaign.title}</h3>

          {/* Description */}
          <p className="text-sm leading-relaxed text-muted-text mb-4 line-clamp-2 flex-1">
            {campaign.description}
          </p>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="h-[6px] bg-divider rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <div className="text-xl font-bold text-primary">
                ${campaign.raised.toLocaleString()}
              </div>
              <div className="text-xs text-muted-text">
                raised of ${campaign.goal.toLocaleString()}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xl font-bold text-text">{campaign.daysLeft}</div>
              <div className="text-xs text-muted-text">days left</div>
            </div>
          </div>

          {/* Backers */}
          <div className="text-sm text-muted-text">
            {campaign.backers.toLocaleString()} backers
          </div>
        </div>
      </div>
    </Link>
  );
}

