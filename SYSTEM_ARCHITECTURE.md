# SnapFix System Architecture Diagram

## High-Level System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                     SnapFix Mobile App (React Native/Expo)      │
│                                                                 │
│  ┌────────────────────┐           ┌────────────────────┐       │
│  │  Customer Flow     │           │  Provider Flow     │       │
│  │                    │           │                    │       │
│  │ 1. Auth (OTP)      │           │ 1. Register/Verify │       │
│  │ 2. Browse Services │           │ 2. List Services   │       │
│  │ 3. Search Providers│           │ 3. Manage Bookings │       │
│  │ 4. Book Service    │           │ 4. Track Earnings  │       │
│  │ 5. Live Chat       │           │ 5. See Reviews     │       │
│  │ 6. Pay            │           │ 6. Cash Out        │       │
│  │ 7. Rate & Review  │           │                    │       │
│  └────────────────────┘           └────────────────────┘       │
└─────────────────────────────────────────────────────────────────┘
              │                                  │
              │ REST API + WebSocket            │
              │                                 │
┌─────────────▼─────────────────────────────────▼─────────────────┐
│                    Django REST API Backend                      │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────┐       │
│  │   Accounts   │  │  Bookings    │  │   Payments     │       │
│  │              │  │              │  │                │       │
│  │ - User Auth  │  │ - Create Job │  │ - Process Pay  │       │
│  │ - Profiles   │  │ - Status FSM │  │ - Wallet Mgmt  │       │
│  │ - Roles      │  │ - Pricing    │  │ - Promos       │       │
│  └──────────────┘  └──────────────┘  └────────────────┘       │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────┐       │
│  │   Providers  │  │   Services   │  │  Reviews       │       │
│  │              │  │              │  │                │       │
│  │ - Profile    │  │ - Categories │  │ - Ratings      │       │
│  │ - Services   │  │ - Details    │  │ - Comments     │       │
│  │ - Avail.     │  │ - Pricing    │  │ - Photos       │       │
│  │ - Verify     │  │              │  │ - Responses    │       │
│  └──────────────┘  └──────────────┘  └────────────────┘       │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────┐       │
│  │   Chat       │  │ Notifications│  │  Locations     │       │
│  │              │  │              │  │                │       │
│  │ - Messages   │  │ - FCM Push   │  │ - Addresses    │       │
│  │ - Read Sync  │  │ - In-App     │  │ - Service Area │       │
│  │ - Real-time  │  │ - Prefs      │  │ - Nearby       │       │
│  └──────────────┘  └──────────────┘  └────────────────┘       │
│                                                                 │
│                  ALL WITH PROPER PERMISSIONS                   │
│              (Customer vs Provider vs Admin)                    │
└─────────────┬────────────────────────────────────┬──────────────┘
              │                                    │
              │ PostgreSQL Protocol              │ Redis Protocol
              │                                  │
┌─────────────▼──────────────────┐      ┌───────▼──────────────┐
│    PostgreSQL Database         │      │   Redis Cache        │
│    (40+ Tables)                │      │                      │
│                                │      │ - Session Store      │
│ ✅ Users & Auth                │      │ - Real-time data     │
│ ✅ Bookings & History          │      │ - Message Queue      │
│ ✅ Payments & Wallet           │      │                      │
│ ✅ Services & Categories       │      └──────────────────────┘
│ ✅ Providers & Verification    │
│ ✅ Reviews & Ratings           │
│ ✅ Locations & Areas           │
│ ✅ Chat Rooms & Messages       │      ┌──────────────────────┐
│ ✅ Notifications               │      │  Firebase/FCM        │
│ ✅ Promotions & Codes          │      │                      │
│                                │      │ - Push Notifications │
│ Indexes: ✅ 10+ on hot queries  │      │ - Message delivery   │
│ Audit Trail: ✅ created_at/    │      │ - Token Management   │
│             updated_at         │      └──────────────────────┘
└────────────────────────────────┘
```

---

## Data Flow: Customer Books a Service

```
┌─────────────┐
│  CUSTOMER   │
│  App        │
└──────┬──────┘
       │
       │ 1. POST /api/bookings/
       │    { service, provider, date, address, price }
       ▼
┌──────────────────────┐
│  BookingViewSet      │
│  - Validate data     │
│  - Create Booking    │
│  - Return ID         │
└──────┬───────────────┘
       │
       │ 2. Save to DB
       ▼
┌──────────────────────┐
│  Booking Table       │
│  Status: PENDING     │
│  Payment: PENDING    │
│  Created             │
└──────┬───────────────┘
       │
       │ 3. Notification Task
       │    (Celery + Redis)
       ▼
┌──────────────────────┐
│  PROVIDER App        │
│  Push: "New Job!"    │
│  See details         │
└──────┬───────────────┘
       │
       │ 4. PROVIDER accepts
       │    (or counters price)
       │
       ▼
┌──────────────────────┐
│  Booking Status      │
│  ✅ ACCEPTED         │
│  Counter available   │
└──────┬───────────────┘
       │
       │ 5. Notification to CUSTOMER
       ▼
┌──────────────────────┐
│  CUSTOMER App        │
│  "Accepted! ETA 20min"
│  Chat opens          │
└──────────────────────┘
```

---

## Database Relationship Diagram (Simplified)

```
                    ┌─────────────┐
                    │   User      │
                    │ (Custom)    │
                    │ - email     │
                    │ - role      │
                    │ - verified  │
                    └────┬────────┘
          ┌─────────────┬─┴─────────────┐
          │             │               │
          ▼             ▼               ▼
    ┌─────────────┐ ┌──────────┐  ┌──────────────┐
    │  Customer   │ │ Provider │  │   Admin      │
    │  (is user)  │ │(is user) │  │  (is user)   │
    └─────────────┘ └──┬───────┘  └──────────────┘
                       │
        ┌──────────────┴──────────────┐
        ▼                             ▼
    ┌─────────────────┐         ┌──────────────────┐
    │ ProviderService │         │ ProviderProfile  │
    │ (what they do)  │         │ (verification)   │
    └─────────────────┘         └──────────────────┘
        │
        │ 1..* (one service offered by many providers)
        │
    ┌───▼──────────────────────────────┐
    │ Booking                          │
    │ - customer_id (FK → User)        │
    │ - provider_id (FK → Provider)    │
    │ - service_id (FK → ProviderSvc)  │
    │ - status: PENDING|ACCEPTED|...   │
    │ - payment_status: PENDING|PAID   │
    └───┬──────────────────────────────┘
        │
        ├──────────────┬─────────────┐
        ▼              ▼             ▼
    ┌────────────┐ ┌─────────┐ ┌──────────┐
    │ Payment    │ │ Review  │ │ChatRoom  │
    │(transaction)│ │(rating) │ │(messages)│
    └────────────┘ └─────────┘ └──────────┘
        │
        ▼
    ┌────────────────┐
    │ Wallet         │
    │(balance)       │
    └────────────────┘
```

---

## API Endpoint Structure (To Be Built)

```
/api/
├── auth/
│   ├── register/           [POST] ✅ EXISTS
│   ├── login/              [POST] ✅ EXISTS
│   ├── refresh/            [POST] JWT refresh
│   └── logout/             [POST]
│
├── bookings/
│   ├── [GET] List my bookings
│   ├── [POST] Create booking
│   ├── {id}/ [GET] Booking details
│   ├── {id}/ [PATCH] Update booking
│   ├── {id}/accept/ [POST] Accept booking
│   ├── {id}/counter/ [POST] Counter price
│   ├── {id}/cancel/ [POST] Cancel booking
│   └── {id}/review/ [POST] Rate after complete
│
├── services/
│   ├── categories/ [GET] All categories
│   ├── categories/{id}/ [GET] Category details
│   ├── [GET] All services
│   ├── {id}/ [GET] Service details
│   └── providers/nearby/?lat=&lng=&radius= [GET] Find providers
│
├── payments/
│   ├── [GET] My transactions
│   ├── [POST] Create payment
│   ├── {id}/ [GET] Payment details
│   ├── {id}/refund/ [POST] Refund payment
│   ├── wallet/ [GET] Wallet balance
│   ├── wallet/transactions/ [GET] Transaction history
│   └── wallet/withdraw/ [POST] Cash out
│
├── providers/
│   ├── {id}/ [GET] Provider profile
│   ├── {id}/services/ [GET] Their services
│   ├── {id}/reviews/ [GET] Reviews
│   ├── {id}/rating/ [GET] Overall rating
│   └── me/ [PATCH] Update my profile (Provider only)
│
├── reviews/
│   ├── [GET] My reviews
│   ├── {id}/ [GET] Specific review
│   ├── provider/{id}/ [GET] All for provider
│   └── [POST] Submit review
│
├── chat/
│   ├── bookings/{id}/messages/ [GET] Chat history
│   ├── bookings/{id}/messages/ [POST] Send message
│   └── bookings/{id}/messages/{msg_id}/read/ [POST] Mark read
│
├── notifications/
│   ├── [GET] My notifications
│   ├── {id}/read/ [POST] Mark as read
│   ├── preferences/ [GET] Notification settings
│   └── preferences/ [PATCH] Update settings
│
└── promotions/
    ├── codes/ [GET] Available promo codes
    ├── codes/{code}/apply/ [POST] Apply to booking
    ├── deals/ [GET] Featured deals
    └── banners/ [GET] Marketing banners
```

---

## Technology Stack Details

### Backend
```
Framework: Django 6.0.1
API: Django REST Framework 3.16.1
Auth: JWT (djangorestframework-simplejwt)
Database: PostgreSQL 12+
Real-time: Channels + Redis
Async: Celery
Push Notifications: Firebase Admin SDK
Image Processing: Pillow
Filtering: django-filter
```

### Frontend
```
Framework: React Native
Build Tool: Expo
Language: TypeScript
Navigation: React Navigation
State: (To implement - Redux or Zustand)
Maps: react-native-maps
Real-time: socket.io-client
HTTP: Fetch API
```

### Infrastructure
```
Database: PostgreSQL
Cache: Redis
Message Queue: Redis/Celery
Notifications: Firebase Cloud Messaging
Storage: AWS S3 or Firebase Storage
Payments: Fawry / PayMob / Stripe
Email: Gmail SMTP / Mailgun
```

---

## Key Features & Their Backend Components

### 1. Booking
- **Models**: Booking, BookingHistory
- **Views**: BookingViewSet with custom actions
- **Serializers**: BookingSerializer, BookingDetailSerializer
- **Signals**: Auto-create BookingHistory on status change

### 2. Payments
- **Models**: Payment, Wallet, WalletTransaction, Promotion
- **Views**: PaymentViewSet, WalletViewSet, PromotionViewSet
- **Signals**: Auto-create WalletTransaction on payment
- **External**: Fawry/PayMob webhook handlers

### 3. Real-Time Chat
- **Models**: ChatRoom, Message
- **Consumers**: WebSocket consumer for new messages
- **Routing**: Channels routing config
- **Features**: Message history, read receipts, typing indicators

### 4. Notifications
- **Models**: Notification, NotificationPreference
- **Tasks**: Celery tasks for FCM sending
- **Templates**: Notification message templates
- **Signals**: Auto-create notifications on events

### 5. Reviews & Ratings
- **Models**: Review
- **Views**: ReviewViewSet with detail breakdown
- **Signals**: Auto-update Provider average_rating
- **Queries**: Cached rating for performance

---

## Permission Structure

```
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│   CUSTOMER   │       │   PROVIDER   │       │    ADMIN     │
│              │       │              │       │              │
│ Can:         │       │ Can:         │       │ Can:         │
│ ✅ Book      │       │ ✅ Accept    │       │ ✅ Everything│
│ ✅ Pay       │       │ ✅ Counter   │       │              │
│ ✅ Chat      │       │ ✅ Chat      │       │ ✅ Verify    │
│ ✅ Review    │       │ ✅ Complete  │       │ ✅ Moderate  │
│ ✅ Rate      │       │ ✅ Earn      │       │ ✅ Reports   │
│              │       │              │       │              │
│ Cannot:      │       │ Cannot:      │       │              │
│ ❌ Book own  │       │ ❌ Book jobs │       │              │
│ ❌ See other │       │ ❌ Access    │       │              │
│    chats     │       │    wallets   │       │              │
└──────────────┘       └──────────────┘       └──────────────┘
```

---

## What You Have Now (40% Complete)

```
✅ DATABASE LAYER
   ├── 40+ Tables
   ├── All Relationships
   ├── Proper Indexes
   ├── Foreign Keys
   └── Audit Trail (timestamps)

⏳ API LAYER (IN PROGRESS)
   ├── ❌ Serializers (Build next!)
   ├── ❌ ViewSets (Build next!)
   ├── ❌ Permissions (Build next!)
   ├── ❌ Filters & Pagination (Build next!)
   └── ❌ URL Routing (Build next!)

⏳ INTEGRATION LAYER (TODO)
   ├── ❌ Payment Gateway
   ├── ❌ Real-Time WebSocket
   ├── ❌ FCM Notifications
   └── ❌ Email/SMS Service

⏳ FRONTEND LAYER (TODO)
   ├── ❌ Auth Screens
   ├── ❌ Home Screens
   ├── ❌ Booking Flow
   ├── ❌ Chat UI
   └── ❌ Payment Screens

⏳ DEPLOYMENT (TODO)
   ├── ❌ Docker Setup
   ├── ❌ CI/CD Pipeline
   ├── ❌ Production Config
   └── ❌ Monitoring/Logging
```

---

## Next: Build API Endpoints!

You have the models ready. Now:
1. Create `serializers.py` in each app
2. Create ViewSets in `views.py`
3. Register routes in main `urls.py`
4. Test with Postman

**Estimated time: 2-3 days**

Good luck! 🚀
