<![CDATA[# 📡 WedLanka — API Documentation

This document describes the planned API routes for the WedLanka platform. These endpoints power the invitation management, RSVP tracking, order processing, and admin functionality.

> **Note:** The API is currently in the design phase. This document serves as the specification for implementation.

---

## Table of Contents

- [Base URL](#base-url)
- [Authentication](#authentication)
- [API Endpoints](#api-endpoints)
  - [Invitations](#invitations)
  - [RSVP](#rsvp)
  - [Orders](#orders)
  - [Templates](#templates)
  - [Wishes](#wishes)
  - [Admin](#admin)
- [Error Handling](#error-handling)
- [Rate Limiting](#rate-limiting)

---

## Base URL

```
Development: http://localhost:3000/api
Production:  https://wedlanka.lk/api
```

---

## Authentication

Authentication is required for customer and admin endpoints. Public endpoints (invitation viewing, RSVP submission) do not require authentication.

| Endpoint Category | Auth Required |
|-------------------|--------------|
| Public invitation pages | ❌ No |
| RSVP submission | ❌ No |
| Guest wishes submission | ❌ No |
| Customer dashboard | ✅ Yes |
| Admin dashboard | ✅ Yes (elevated) |

---

## API Endpoints

### Invitations

#### `GET /api/invitations/[slug]`
Retrieve a published invitation by its URL slug.

**Response:**
```json
{
  "id": "inv_abc123",
  "slug": "prabod-sanduni",
  "status": "published",
  "template": "golden-classic",
  "bride": {
    "name": "Sanduni",
    "nameSinhala": "සඳුනි"
  },
  "groom": {
    "name": "Prabod",
    "nameSinhala": "ප්‍රබෝධ්"
  },
  "weddingDate": "2026-09-21",
  "ceremonyTime": "09:30",
  "receptionTime": "18:00",
  "venues": {
    "ceremony": {
      "name": "Temple of the Sacred Tooth",
      "city": "Kandy",
      "mapsUrl": "https://maps.google.com/..."
    },
    "reception": {
      "name": "Cinnamon Grand",
      "city": "Colombo",
      "mapsUrl": "https://maps.google.com/..."
    }
  },
  "language": "both",
  "colorTheme": "gold-classic",
  "message": "We are delighted to invite you...",
  "photos": {
    "bride": "/uploads/bride.jpg",
    "groom": "/uploads/groom.jpg",
    "couple": "/uploads/couple.jpg",
    "gallery": ["/uploads/gallery1.jpg", "/uploads/gallery2.jpg"]
  },
  "features": {
    "countdown": true,
    "rsvp": true,
    "wishes": true,
    "music": true,
    "gallery": true,
    "maps": true,
    "envelope": true
  },
  "viewCount": 523,
  "createdAt": "2026-06-01T10:00:00Z",
  "expiresAt": "2027-06-01T10:00:00Z"
}
```

---

#### `GET /api/invitations` *(Auth Required)*
List all invitations for the authenticated customer.

#### `POST /api/invitations` *(Admin Only)*
Create a new invitation.

#### `PATCH /api/invitations/[id]` *(Admin Only)*
Update an existing invitation.

#### `DELETE /api/invitations/[id]` *(Admin Only)*
Delete an invitation.

---

### RSVP

#### `POST /api/rsvp`
Submit an RSVP for an invitation. **No authentication required.**

**Request:**
```json
{
  "invitationId": "inv_abc123",
  "guestName": "Kamal Perera",
  "email": "kamal@example.com",
  "phone": "+94771234567",
  "attending": true,
  "guestCount": 2,
  "dietaryNotes": "Vegetarian",
  "message": "Congratulations! So happy for you both!"
}
```

**Response:**
```json
{
  "id": "rsvp_xyz789",
  "status": "confirmed",
  "message": "Thank you for your RSVP!"
}
```

---

#### `GET /api/rsvp?invitationId=[id]` *(Auth Required)*
Get all RSVPs for a specific invitation.

**Response:**
```json
{
  "total": 147,
  "attending": 112,
  "declined": 23,
  "pending": 12,
  "rsvps": [
    {
      "id": "rsvp_xyz789",
      "guestName": "Kamal Perera",
      "attending": true,
      "guestCount": 2,
      "submittedAt": "2026-06-15T14:30:00Z"
    }
  ]
}
```

---

### Orders

#### `POST /api/orders`
Submit a new invitation order. **No authentication required** (guest checkout).

**Request:**
```json
{
  "template": "golden-classic",
  "plan": "premium",
  "bride": {
    "name": "Sanduni",
    "nameSinhala": "සඳුනි"
  },
  "groom": {
    "name": "Prabod",
    "nameSinhala": "ප්‍රබෝධ්"
  },
  "weddingDate": "2026-09-21",
  "ceremonyTime": "09:30",
  "nekathTime": "08:15",
  "receptionTime": "18:00",
  "ceremonyVenue": {
    "name": "Temple of the Sacred Tooth",
    "city": "Kandy",
    "address": "Sri Dalada Veediya",
    "mapsUrl": "https://maps.google.com/..."
  },
  "receptionVenue": {
    "name": "Cinnamon Grand",
    "city": "Colombo",
    "address": "77 Galle Rd",
    "mapsUrl": "https://maps.google.com/..."
  },
  "language": "both",
  "colorTheme": "gold-classic",
  "message": "We are delighted to invite you...",
  "dressCode": "Formal",
  "contactEmail": "couple@example.com",
  "contactPhone": "+94771234567"
}
```

**Response:**
```json
{
  "orderId": "WL-2026-0042",
  "status": "pending",
  "amount": 9999,
  "currency": "LKR",
  "paymentMethod": "bank_transfer",
  "bankDetails": {
    "bank": "Commercial Bank of Ceylon",
    "accountName": "WedLanka",
    "accountNumber": "XXXX-XXXX-XXXX",
    "branch": "Colombo"
  },
  "message": "Order placed successfully! Please complete the bank transfer and share the receipt."
}
```

---

#### `GET /api/orders` *(Admin Only)*
List all orders with filtering and pagination.

#### `GET /api/orders/[id]` *(Auth Required)*
Get details of a specific order.

#### `PATCH /api/orders/[id]` *(Admin Only)*
Update order status (pending → confirmed → completed).

---

### Templates

#### `GET /api/templates`
List all available templates. **Public endpoint.**

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| `category` | string | Filter by category (buddhist, modern, garden, classic, royal, minimal) |
| `plan` | string | Filter by pricing plan (basic, standard, premium, luxury) |
| `language` | string | Filter by language support (en, si, both) |

**Response:**
```json
{
  "templates": [
    {
      "id": "tmpl_001",
      "name": "Poruwa Ceremony",
      "slug": "poruwa-ceremony",
      "category": "buddhist",
      "price": 5000,
      "currency": "LKR",
      "plan": "standard",
      "languages": ["en", "si"],
      "previewUrl": "/templates/poruwa-ceremony/preview",
      "thumbnailUrl": "/images/templates/poruwa.jpg",
      "features": ["countdown", "rsvp", "wishes", "maps"]
    }
  ]
}
```

---

### Wishes

#### `POST /api/wishes`
Submit a wish/message for a couple. **No authentication required.**

**Request:**
```json
{
  "invitationId": "inv_abc123",
  "guestName": "Nimali Fernando",
  "message": "Wishing you a lifetime of love and happiness! 💍"
}
```

---

#### `GET /api/wishes?invitationId=[id]` *(Auth Required)*
Get all wishes for a specific invitation.

---

### Admin

#### `GET /api/admin/dashboard` *(Admin Only)*
Get dashboard KPI data.

**Response:**
```json
{
  "revenue": {
    "total": 1250000,
    "currency": "LKR",
    "trend": "+12%",
    "monthly": [85000, 92000, 105000, 98000, 115000, 125000]
  },
  "orders": {
    "total": 156,
    "pending": 7,
    "completed": 142,
    "cancelled": 7
  },
  "templates": {
    "total": 52,
    "active": 48
  },
  "customers": {
    "total": 134,
    "active": 98
  },
  "recentOrders": [...],
  "recentCustomers": [...]
}
```

---

## Error Handling

All errors follow a consistent format:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Wedding date must be in the future",
    "field": "weddingDate"
  }
}
```

### HTTP Status Codes

| Code | Meaning |
|------|---------|
| `200` | Success |
| `201` | Created |
| `400` | Bad Request (validation error) |
| `401` | Unauthorized |
| `403` | Forbidden (insufficient permissions) |
| `404` | Not Found |
| `429` | Rate Limited |
| `500` | Internal Server Error |

---

## Rate Limiting

| Endpoint | Limit |
|----------|-------|
| Public (GET) | 100 requests/minute |
| RSVP/Wishes (POST) | 10 requests/minute per IP |
| Authenticated | 200 requests/minute |
| Admin | 500 requests/minute |

---

*Last updated: June 2026*
]]>
