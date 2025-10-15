# API Specification

This document outlines the API structure for future backend integration.

## Base URL
```
Production: https://api.crowdfund.com/v1
Development: http://localhost:8000/api/v1
```

---

## Authentication

All authenticated endpoints require a Bearer token:
```
Authorization: Bearer {token}
```

---

## Endpoints

### Campaigns

#### GET /campaigns
Get list of campaigns with filtering and pagination

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 9, max: 50)
- `category` (string): Filter by category
- `country` (string): Filter by country
- `zakat_verified` (boolean): Filter Zakat verified campaigns
- `sort_by` (string): Sort option (trending, ending_soon, newest, most_funded)
- `search` (string): Search query

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "title": "Emergency Relief for Gaza Families",
      "description": "Provide essential food, water...",
      "story": "Full story text...",
      "category": "Emergency Relief",
      "country": "Palestine",
      "image": "https://...",
      "raised": 145000,
      "goal": 200000,
      "backers": 1250,
      "days_left": 15,
      "zakat_verified": true,
      "featured": true,
      "trending": true,
      "organizer": {
        "id": 1,
        "name": "Global Relief Foundation",
        "verified": true
      },
      "created_at": "2024-10-01T00:00:00Z",
      "updated_at": "2024-10-15T12:00:00Z"
    }
  ],
  "meta": {
    "current_page": 1,
    "total_pages": 5,
    "total_items": 45,
    "items_per_page": 9
  }
}
```

#### GET /campaigns/:id
Get single campaign details

**Response:**
```json
{
  "data": {
    "id": 1,
    "title": "Emergency Relief for Gaza Families",
    "description": "Provide essential food, water...",
    "story": "Full story text...",
    "category": "Emergency Relief",
    "country": "Palestine",
    "image": "https://...",
    "raised": 145000,
    "goal": 200000,
    "backers": 1250,
    "days_left": 15,
    "zakat_verified": true,
    "featured": true,
    "trending": true,
    "organizer": {
      "id": 1,
      "name": "Global Relief Foundation",
      "verified": true,
      "avatar": "https://..."
    },
    "updates": [
      {
        "id": 1,
        "title": "First Aid Shipment Delivered",
        "content": "We successfully delivered...",
        "created_at": "2024-10-10T00:00:00Z"
      }
    ],
    "comments": [
      {
        "id": 1,
        "author": {
          "id": 123,
          "name": "Sarah Ahmed",
          "avatar": "https://..."
        },
        "content": "May Allah bless this effort...",
        "donation_amount": 100,
        "created_at": "2024-10-12T00:00:00Z"
      }
    ],
    "created_at": "2024-10-01T00:00:00Z",
    "updated_at": "2024-10-15T12:00:00Z"
  }
}
```

#### POST /campaigns
Create new campaign (requires authentication)

**Request Body:**
```json
{
  "title": "Campaign Title",
  "description": "Short description",
  "story": "Full story content",
  "category": "Emergency Relief",
  "country": "Palestine",
  "goal": 50000,
  "duration_days": 30,
  "zakat_eligible": true,
  "images": ["image_url_1", "image_url_2"]
}
```

**Response:**
```json
{
  "data": {
    "id": 123,
    "title": "Campaign Title",
    "status": "pending_review",
    "created_at": "2024-10-15T12:00:00Z"
  },
  "message": "Campaign submitted for review"
}
```

#### PATCH /campaigns/:id
Update campaign (requires authentication, owner only)

**Request Body:**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "story": "Updated story"
}
```

#### DELETE /campaigns/:id
Delete campaign (requires authentication, owner only)

---

### Donations

#### POST /campaigns/:id/donate
Make a donation (requires authentication)

**Request Body:**
```json
{
  "amount": 100,
  "currency": "USD",
  "payment_method": "stripe",
  "payment_token": "tok_xxx",
  "is_anonymous": false,
  "comment": "May Allah bless this effort"
}
```

**Response:**
```json
{
  "data": {
    "id": 456,
    "campaign_id": 1,
    "amount": 100,
    "currency": "USD",
    "status": "completed",
    "receipt_url": "https://...",
    "created_at": "2024-10-15T12:00:00Z"
  },
  "message": "Donation successful"
}
```

#### GET /donations
Get user's donation history (requires authentication)

**Query Parameters:**
- `page` (number)
- `limit` (number)

**Response:**
```json
{
  "data": [
    {
      "id": 456,
      "campaign": {
        "id": 1,
        "title": "Emergency Relief for Gaza Families",
        "image": "https://..."
      },
      "amount": 100,
      "currency": "USD",
      "status": "completed",
      "created_at": "2024-10-15T12:00:00Z"
    }
  ],
  "meta": {
    "total_donated": 500,
    "total_campaigns": 5
  }
}
```

---

### Updates

#### POST /campaigns/:id/updates
Create campaign update (requires authentication, owner only)

**Request Body:**
```json
{
  "title": "Update Title",
  "content": "Update content...",
  "notify_backers": true
}
```

**Response:**
```json
{
  "data": {
    "id": 789,
    "campaign_id": 1,
    "title": "Update Title",
    "content": "Update content...",
    "created_at": "2024-10-15T12:00:00Z"
  }
}
```

---

### Comments

#### POST /campaigns/:id/comments
Add comment to campaign (requires authentication)

**Request Body:**
```json
{
  "content": "Great initiative!",
  "donation_id": 456
}
```

**Response:**
```json
{
  "data": {
    "id": 101,
    "campaign_id": 1,
    "author": {
      "id": 123,
      "name": "Sarah Ahmed"
    },
    "content": "Great initiative!",
    "donation_amount": 100,
    "created_at": "2024-10-15T12:00:00Z"
  }
}
```

---

### Categories

#### GET /categories
Get all campaign categories

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Emergency Relief",
      "slug": "emergency-relief",
      "icon": "🚨",
      "campaign_count": 45
    },
    {
      "id": 2,
      "name": "Education",
      "slug": "education",
      "icon": "📚",
      "campaign_count": 32
    }
  ]
}
```

---

### Countries

#### GET /countries
Get all supported countries

**Response:**
```json
{
  "data": [
    {
      "code": "PS",
      "name": "Palestine",
      "campaign_count": 28
    },
    {
      "code": "SY",
      "name": "Syria",
      "campaign_count": 15
    }
  ]
}
```

---

### Search

#### GET /search
Global search across campaigns

**Query Parameters:**
- `q` (string): Search query
- `type` (string): Filter by type (campaigns, organizers)
- `limit` (number): Results limit

**Response:**
```json
{
  "data": {
    "campaigns": [
      {
        "id": 1,
        "title": "Emergency Relief...",
        "description": "...",
        "image": "https://..."
      }
    ],
    "organizers": [
      {
        "id": 1,
        "name": "Global Relief Foundation",
        "verified": true
      }
    ]
  }
}
```

---

### Statistics

#### GET /stats
Get platform statistics

**Response:**
```json
{
  "data": {
    "total_donors": 15234,
    "total_campaigns": 456,
    "total_raised": 3200000,
    "countries_served": 65,
    "active_campaigns": 123,
    "completed_campaigns": 333
  }
}
```

---

### User

#### POST /auth/register
Register new user

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure_password",
  "country": "US"
}
```

#### POST /auth/login
Login user

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "secure_password"
}
```

**Response:**
```json
{
  "data": {
    "user": {
      "id": 123,
      "name": "John Doe",
      "email": "john@example.com",
      "avatar": "https://..."
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### GET /auth/me
Get current user (requires authentication)

**Response:**
```json
{
  "data": {
    "id": 123,
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "https://...",
    "created_campaigns": 2,
    "total_donated": 500,
    "backed_campaigns": 12
  }
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "error": {
    "code": "INVALID_REQUEST",
    "message": "The request is invalid",
    "details": {
      "field": "email",
      "issue": "Email is already registered"
    }
  }
}
```

### Error Codes
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `429` - Rate Limit Exceeded
- `500` - Internal Server Error

---

## Rate Limiting

- **Anonymous**: 100 requests per 15 minutes
- **Authenticated**: 1000 requests per 15 minutes
- **Donations**: 10 per hour per user

Headers:
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1634567890
```

---

## Webhooks

For payment processing and notifications:

### POST /webhooks/stripe
Stripe payment webhook

### POST /webhooks/notifications
Campaign notifications webhook

---

## File Uploads

#### POST /uploads/image
Upload campaign image

**Request:**
- Multipart form data
- Max size: 5MB
- Formats: JPG, PNG, WebP

**Response:**
```json
{
  "data": {
    "url": "https://cdn.crowdfund.com/images/abc123.jpg",
    "thumbnail": "https://cdn.crowdfund.com/images/abc123_thumb.jpg"
  }
}
```

---

## Pagination

All list endpoints support pagination:

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 50)

**Response Meta:**
```json
{
  "meta": {
    "current_page": 1,
    "total_pages": 10,
    "total_items": 100,
    "items_per_page": 10,
    "has_next": true,
    "has_prev": false
  }
}
```

---

## Filtering

Common filter parameters:
- `category`: Filter by category slug
- `country`: Filter by country code
- `zakat_verified`: Boolean
- `status`: Campaign status
- `min_goal`: Minimum goal amount
- `max_goal`: Maximum goal amount

---

## Sorting

Common sort parameters:
- `sort_by`: Field to sort by
- `order`: `asc` or `desc`

Examples:
- `?sort_by=created_at&order=desc`
- `?sort_by=raised&order=desc`

---

## Real-time Updates

WebSocket connection for real-time updates:

```
wss://api.crowdfund.com/ws
```

**Events:**
- `donation.created`: New donation received
- `campaign.updated`: Campaign updated
- `goal.reached`: Campaign reached goal
- `comment.created`: New comment added

---

## Data Models

### Campaign
```typescript
interface Campaign {
  id: number;
  title: string;
  description: string;
  story: string;
  category: string;
  country: string;
  image: string;
  raised: number;
  goal: number;
  backers: number;
  days_left: number;
  zakat_verified: boolean;
  featured: boolean;
  trending: boolean;
  organizer: Organizer;
  updates: Update[];
  comments: Comment[];
  created_at: string;
  updated_at: string;
}
```

### Donation
```typescript
interface Donation {
  id: number;
  campaign_id: number;
  user_id: number;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  payment_method: string;
  is_anonymous: boolean;
  comment?: string;
  created_at: string;
}
```

---

*This API specification provides a complete backend structure for the crowdfunding platform.*

