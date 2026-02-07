# KasKuz - Product Requirements Document

## Overview

| Attribute | Value |
|-----------|-------|
| **Product Name** | KasKuz |
| **Document Version** | 1.0 |
| **Last Updated** | February 7, 2026 |
| **Target Release** | Q2 2026 (MVP 1) |
| **Product Owner** | [TBD] |
| **Tech Lead** | [TBD] |
| **Design Lead** | [TBD] |
| **QA Lead** | [TBD] |

---

## Quick Links

| Resource | Link |
|----------|------|
| **Design Files** | [Figma - KasKuz Design System](#) |
| **Technical Spec** | [Architecture Document](#) |
| **Project Board** | [Jira Board](#) |
| **Prototype** | [Interactive Prototype](#) |
| **API Documentation** | [API Docs](#) |

---

## Background

### Context

The online community landscape is fragmented across multiple platforms—forums like Reddit, social feeds like Twitter/X, and chat-based communities like Discord. Users, especially Gen-Z demographics, are forced to context-switch between platforms to participate in discussions, share content, and build communities.

Traditional forum platforms suffer from:
- **Outdated aesthetics** that fail to attract younger users
- **Poor mobile experiences** designed for desktop-first usage
- **Lack of real-time engagement** features
- **Fragmented feature sets** requiring multiple platforms

KasKuz aims to unify the best elements of forums, social media, and community building into a single, visually stunning platform with a glassmorphism design language inspired by iOS 17+.

### Current State

| Metric | Industry Baseline | Opportunity |
|--------|-------------------|-------------|
| Forum platform monthly active users (18-25 age group) | 12% of total users | 40%+ potential with modern UX |
| Mobile usage on traditional forums | 25% | 70%+ with mobile-first design |
| Average session duration (forums) | 4.2 minutes | 12+ minutes with engaging UX |
| User retention (Day 30) | 15% | 35%+ with community features |

### Problem Statement

**Primary Problem:** Gen-Z users lack a unified, visually modern platform that combines forum-style discussions, social media interactions, and community building in a single, mobile-first experience.

**Impact:**
- Users abandon traditional forums due to outdated UI/UX
- Community managers struggle with fragmented moderation tools
- Content creators cannot effectively build engaged communities
- Real-time engagement expectations are unmet by static forum designs

### Current Workarounds

| Workaround | Limitation |
|------------|------------|
| Use Reddit for forums + Discord for chat | Context switching, fragmented identity |
| Use Twitter/X for quick posts + Reddit for discussions | No unified community management |
| Use Facebook Groups | Declining Gen-Z engagement, privacy concerns |
| Build custom community with multiple tools | High cost, technical complexity |

---

## Objectives

### Business Objectives

| # | Objective | Success Indicator |
|---|-----------|-------------------|
| 1 | Capture Gen-Z market share in community platforms | 50,000 MAU within 6 months of launch |
| 2 | Establish KasKuz as the go-to modern forum platform | 4.5+ app store rating |
| 3 | Build sustainable community engagement | DAU/MAU ratio > 30% |
| 4 | Enable vibrant sub-communities | 500+ active communities within 6 months |
| 5 | Position for future monetization | Infrastructure supporting premium features |

### User Objectives

| User Segment | Objective | Benefit |
|--------------|-----------|---------|
| **Community Member** | Engage with content in a visually appealing, mobile-friendly environment | Seamless, enjoyable participation across devices |
| **Content Creator** | Build and grow an engaged audience | Unified platform for all community interactions |
| **Community Manager** | Effectively moderate and grow communities | Comprehensive tools in one platform |
| **Casual Browser** | Discover interesting content and communities | Algorithmic feed surfaces relevant content |

---

## Success Metrics

### Primary Metrics

| Metric | Baseline | Target (MVP) | Target (6M) | Measurement Method | Timeline |
|--------|----------|--------------|-------------|-------------------|----------|
| Monthly Active Users (MAU) | 0 | 10,000 | 50,000 | Analytics Dashboard | Monthly |
| Daily Active Users (DAU) | 0 | 2,000 | 15,000 | Analytics Dashboard | Daily |
| DAU/MAU Ratio | N/A | 20% | 30% | Calculated | Weekly |
| Average Session Duration | N/A | 8 min | 12 min | Analytics Dashboard | Weekly |

### Secondary Metrics

| Metric | Baseline | Target (MVP) | Target (6M) | Measurement Method | Timeline |
|--------|----------|--------------|-------------|-------------------|----------|
| Threads Created (daily) | 0 | 200 | 2,000 | Database Query | Daily |
| Comments per Thread (avg) | 0 | 5 | 15 | Database Query | Weekly |
| Communities Created | 0 | 50 | 500 | Database Query | Monthly |
| User Retention (Day 7) | N/A | 25% | 40% | Cohort Analysis | Weekly |
| User Retention (Day 30) | N/A | 15% | 30% | Cohort Analysis | Monthly |
| Mobile Usage % | N/A | 60% | 70% | Analytics Dashboard | Weekly |

### Quality Metrics

| Metric | Target | Measurement Method |
|--------|--------|-------------------|
| Lighthouse Performance Score | 90+ | Automated Testing |
| Lighthouse Accessibility Score | 90+ | Automated Testing |
| Core Web Vitals (LCP) | < 2.5s | Google Search Console |
| Core Web Vitals (CLS) | < 0.1 | Google Search Console |
| Error Rate (API) | < 0.1% | Monitoring Dashboard |

---

## Scope

### MVP 1 Goals

Deliver a fully functional community platform with:
1. User authentication and profile management
2. Thread creation with rich text editor
3. Nested comment system with voting
4. Community creation and management
5. Feed with algorithmic and chronological options
6. Real-time notifications
7. Glassmorphism UI with dark mode support
8. Mobile-responsive design

### In-Scope (MVP 1)

#### Authentication & User Management
| Feature | Description | Priority |
|---------|-------------|----------|
| ✅ Multi-provider Auth | Google, GitHub, Email/Password via NextAuth.js | P0 |
| ✅ User Registration | Email verification, username selection | P0 |
| ✅ User Profiles | Avatar, bio, banner, karma display | P0 |
| ✅ Profile Customization | Edit bio, upload avatar/banner | P1 |
| ✅ Session Management | Persistent sessions, logout from all devices | P1 |

#### Forum System
| Feature | Description | Priority |
|---------|-------------|----------|
| ✅ Thread Creation | Rich text editor with Tiptap/Lexical | P0 |
| ✅ Media Embedding | Images, links with rich previews | P0 |
| ✅ Categories | Hierarchical category structure | P0 |
| ✅ Thread Listing | List view with glassmorphic preview cards | P0 |
| ✅ Sorting | Hot, New, Top, Controversial algorithms | P1 |
| ✅ Infinite Scroll | Virtualized list for performance | P1 |
| ✅ Thread Detail View | Full thread with comments | P0 |

#### Comment System
| Feature | Description | Priority |
|---------|-------------|----------|
| ✅ Nested Comments | Unlimited depth threading | P0 |
| ✅ Comment Creation | Rich text with basic formatting | P0 |
| ✅ Upvote/Downvote | Karma system for comments | P0 |
| ✅ Comment Editing | Edit own comments within time limit | P1 |
| ✅ Comment Deletion | Soft delete with "[deleted]" placeholder | P1 |

#### Community Features
| Feature | Description | Priority |
|---------|-------------|----------|
| ✅ Community Creation | Name, description, rules, category | P0 |
| ✅ Community Listing | Browse and search communities | P0 |
| ✅ Community Page | Community info, threads, members | P0 |
| ✅ Join/Leave | Follow/unfollow communities | P0 |
| ✅ Community Settings | Edit name, description, rules | P1 |

#### Social Features
| Feature | Description | Priority |
|---------|-------------|----------|
| ✅ Home Feed | Aggregated content from followed communities/users | P0 |
| ✅ Feed Sorting | Algorithmic and chronological options | P1 |
| ✅ Follow Users | Follow/unfollow other users | P0 |
| ✅ Upvote/Downvote Threads | Karma system for threads | P0 |
| ✅ Bookmarks | Save threads for later | P1 |
| ✅ Share | Share thread URL | P1 |

#### Notifications
| Feature | Description | Priority |
|---------|-------------|----------|
| ✅ In-App Notifications | Badge indicator, notification list | P0 |
| ✅ Notification Types | Replies, mentions, follows, upvotes | P0 |
| ✅ Mark as Read | Individual and bulk marking | P1 |
| ✅ Real-time Updates | Live notification delivery | P1 |

#### Moderation (Basic)
| Feature | Description | Priority |
|---------|-------------|----------|
| ✅ Report Content | Report threads/comments for review | P1 |
| ✅ Hide Content | Moderators can hide reported content | P1 |
| ✅ Pin Threads | Pin important threads in community | P1 |
| ✅ Lock Threads | Prevent new comments on thread | P1 |

#### UI/UX
| Feature | Description | Priority |
|---------|-------------|----------|
| ✅ Glassmorphism Design | Backdrop blur, gradients, semi-transparency | P0 |
| ✅ Dark Mode | Full dark theme support | P0 |
| ✅ Mobile-First Responsive | 320px to 4K support | P0 |
| ✅ Bottom Navigation (Mobile) | iOS-style navigation bar | P0 |
| ✅ Skeleton Loaders | Loading states for all content | P1 |
| ✅ Micro-animations | Framer Motion transitions | P1 |

### Out-of-Scope (MVP 1)

| Feature | Reason | Future Phase |
|---------|--------|--------------|
| ❌ Direct Messaging | Complexity, focus on public features first | MVP 2 |
| ❌ Stories (24-hour posts) | Advanced feature, low priority for MVP | MVP 3 |
| ❌ Polls | Secondary interaction type | MVP 2 |
| ❌ Advanced Moderation | User bans, IP tracking, AutoMod | MVP 2 |
| ❌ Achievements/Badges | Gamification layer | MVP 2 |
| ❌ API for Third Parties | External integrations | MVP 3 |
| ❌ Native Mobile Apps | React Native implementation | MVP 3 |
| ❌ Monetization | Premium features, tipping | MVP 3 |
| ❌ AI Content Moderation | ML-based filtering | MVP 3 |
| ❌ PWA Offline Support | Service worker complexity | MVP 2 |

### Future Iterations Roadmap

| Phase | Timeline | Key Features |
|-------|----------|--------------|
| **MVP 2** | Q3 2026 | Direct Messaging, Polls, Achievements, Advanced Moderation, PWA |
| **MVP 3** | Q4 2026 | Stories, Third-party API, AI Moderation |
| **V2.0** | Q1 2027 | Native Mobile Apps, Monetization, Premium Features |

---

## User Flow

### Main User Journey: First-Time User to Active Contributor

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              FIRST-TIME USER FLOW                            │
└─────────────────────────────────────────────────────────────────────────────┘

[Landing Page]
      │
      ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Browse as  │────►│  Discover   │────►│  Sign Up    │
│   Guest     │     │  Content    │     │  Prompt     │
└─────────────┘     └─────────────┘     └─────────────┘
                                              │
                          ┌───────────────────┼───────────────────┐
                          ▼                   ▼                   ▼
                    ┌──────────┐        ┌──────────┐        ┌──────────┐
                    │  Google  │        │  GitHub  │        │  Email   │
                    │   Auth   │        │   Auth   │        │   Auth   │
                    └──────────┘        └──────────┘        └──────────┘
                          │                   │                   │
                          └───────────────────┼───────────────────┘
                                              ▼
                                    ┌─────────────────┐
                                    │ Username Setup  │
                                    │ & Profile       │
                                    └─────────────────┘
                                              │
                                              ▼
                                    ┌─────────────────┐
                                    │  Onboarding:    │
                                    │ Follow Topics & │
                                    │  Communities    │
                                    └─────────────────┘
                                              │
                                              ▼
                                    ┌─────────────────┐
                                    │   Home Feed     │
                                    │ (Personalized)  │
                                    └─────────────────┘
                                              │
                    ┌─────────────────────────┼─────────────────────────┐
                    ▼                         ▼                         ▼
            ┌──────────────┐          ┌──────────────┐          ┌──────────────┐
            │   Browse     │          │   View       │          │   Create     │
            │  Communities │          │   Thread     │          │   Thread     │
            └──────────────┘          └──────────────┘          └──────────────┘
                    │                         │                         │
                    ▼                         ▼                         ▼
            ┌──────────────┐          ┌──────────────┐          ┌──────────────┐
            │    Join      │          │   Comment/   │          │   Publish    │
            │  Community   │          │   Upvote     │          │   & Share    │
            └──────────────┘          └──────────────┘          └──────────────┘
                                              │
                                              ▼
                                    ┌─────────────────┐
                                    │   Receive       │
                                    │  Notifications  │
                                    │  & Engage       │
                                    └─────────────────┘
```

### Thread Creation Flow

```
[Home/Community Page]
        │
        ▼
┌───────────────┐     ┌───────────────┐     ┌───────────────┐
│  Click "New   │────►│  Select       │────►│  Rich Text    │
│   Thread"     │     │  Community    │     │   Editor      │
└───────────────┘     └───────────────┘     └───────────────┘
                                                    │
                                                    ▼
                                           ┌───────────────┐
                                           │  Add Title    │
                                           │  & Content    │
                                           └───────────────┘
                                                    │
                                                    ▼
                                           ┌───────────────┐
                                           │  Add Media    │
                                           │  (Optional)   │
                                           └───────────────┘
                                                    │
                                                    ▼
                                           ┌───────────────┐
                                           │   Preview     │
                                           └───────────────┘
                                                    │
                                                    ▼
                                           ┌───────────────┐
                                           │   Publish     │
                                           └───────────────┘
                                                    │
                                                    ▼
                                           ┌───────────────┐
                                           │ Thread Detail │
                                           │    Page       │
                                           └───────────────┘
```

### Error Handling & Edge Cases

| Scenario | Handling |
|----------|----------|
| Auth provider unavailable | Show fallback providers, retry option |
| Network error during post | Save draft locally, retry prompt |
| Duplicate username | Suggest alternatives, clear error message |
| Content exceeds limit | Character counter, prevent submission |
| Rate limiting triggered | Friendly message with countdown |
| Session expired | Auto-redirect to login, preserve current URL |
| Community not found | 404 page with search/browse suggestions |
| Deleted user's content | Show "[deleted]" with preserved replies |

---

## User Stories

### Authentication & User Management

| ID | User Story | Acceptance Criteria | Design | Notes | Platform | JIRA |
|----|------------|---------------------|--------|-------|----------|------|
| US-01 | As a new user, I want to sign up with Google so that I can quickly create an account | **Given** I'm on the landing page<br>**When** I click "Sign up with Google"<br>**Then** I'm redirected to Google OAuth<br>**And** upon success, I'm prompted to choose a username<br>**And** my account is created with my Google profile data | [Figma](#) | Use NextAuth.js | Web/Mobile | - |
| US-02 | As a new user, I want to sign up with email so that I can create an account without OAuth | **Given** I'm on the registration page<br>**When** I enter email, password, and username<br>**Then** I receive a verification email<br>**And** upon verification, my account is activated | [Figma](#) | Include password strength indicator | Web/Mobile | - |
| US-03 | As a user, I want to customize my profile so that I can express my identity | **Given** I'm logged in<br>**When** I navigate to profile settings<br>**Then** I can upload an avatar (max 2MB)<br>**And** I can upload a banner (max 5MB)<br>**And** I can write a bio (max 500 chars)<br>**And** changes are saved and reflected immediately | [Figma](#) | Image optimization on upload | Web/Mobile | - |
| US-04 | As a user, I want to view my karma score so that I can see my community standing | **Given** I'm viewing my profile<br>**When** the page loads<br>**Then** I see my total karma<br>**And** I see karma breakdown (post karma, comment karma) | [Figma](#) | Cache karma calculations | Web/Mobile | - |

### Forum System

| ID | User Story | Acceptance Criteria | Design | Notes | Platform | JIRA |
|----|------------|---------------------|--------|-------|----------|------|
| US-05 | As a user, I want to create a thread so that I can share content with the community | **Given** I'm logged in and in a community<br>**When** I click "New Thread"<br>**Then** a rich text editor opens<br>**And** I can enter a title (5-300 chars)<br>**And** I can enter content with formatting<br>**And** I can embed images and links<br>**And** upon publish, the thread appears in the community | [Figma](#) | Use Tiptap editor | Web/Mobile | - |
| US-06 | As a user, I want to browse threads with different sorting options so that I can discover content | **Given** I'm on a community or home feed<br>**When** I select a sorting option (Hot/New/Top/Controversial)<br>**Then** threads are re-ordered according to the algorithm<br>**And** the selected option is visually indicated<br>**And** my preference is remembered | [Figma](#) | Persist sort preference | Web/Mobile | - |
| US-07 | As a user, I want to view a thread so that I can read the full content and comments | **Given** I click on a thread preview<br>**When** the thread page loads<br>**Then** I see the full thread content<br>**And** I see the author info and karma<br>**And** I see all comments in nested structure<br>**And** I can upvote/downvote the thread | [Figma](#) | SSR for SEO | Web/Mobile | - |
| US-08 | As a user, I want infinite scroll so that I can browse content seamlessly | **Given** I'm on a thread list<br>**When** I scroll to the bottom<br>**Then** more threads are automatically loaded<br>**And** a loading indicator shows during fetch<br>**And** scroll position is preserved | [Figma](#) | Use virtualization | Web/Mobile | - |

### Comment System

| ID | User Story | Acceptance Criteria | Design | Notes | Platform | JIRA |
|----|------------|---------------------|--------|-------|----------|------|
| US-09 | As a user, I want to comment on a thread so that I can participate in discussions | **Given** I'm logged in and viewing a thread<br>**When** I type in the comment box and click submit<br>**Then** my comment appears at the top of comments<br>**And** the thread's comment count increases<br>**And** the author receives a notification | [Figma](#) | Real-time update | Web/Mobile | - |
| US-10 | As a user, I want to reply to a comment so that I can have threaded discussions | **Given** I'm viewing a comment<br>**When** I click "Reply"<br>**Then** a reply box opens below the comment<br>**And** upon submit, my reply appears nested under the parent<br>**And** the parent comment author is notified | [Figma](#) | Unlimited nesting depth | Web/Mobile | - |
| US-11 | As a user, I want to upvote/downvote comments so that I can indicate quality | **Given** I'm viewing comments<br>**When** I click upvote on a comment<br>**Then** the vote count increases by 1<br>**And** the upvote icon is highlighted<br>**And** clicking again removes my vote<br>**And** the comment author's karma is affected | [Figma](#) | Optimistic UI update | Web/Mobile | - |
| US-12 | As a user, I want to edit my comment so that I can fix mistakes | **Given** I'm viewing my own comment (within 5 mins)<br>**When** I click "Edit"<br>**Then** the comment becomes editable<br>**And** upon save, the edited content is shown<br>**And** an "edited" label is displayed | [Figma](#) | 5-minute edit window | Web/Mobile | - |

### Community Features

| ID | User Story | Acceptance Criteria | Design | Notes | Platform | JIRA |
|----|------------|---------------------|--------|-------|----------|------|
| US-13 | As a user, I want to create a community so that I can build a space for my interests | **Given** I'm logged in<br>**When** I click "Create Community"<br>**Then** I can enter name (3-21 chars, unique)<br>**And** I can enter description (max 500 chars)<br>**And** I can set community rules<br>**And** I can choose a category<br>**And** upon creation, I become the admin | [Figma](#) | Check name availability | Web/Mobile | - |
| US-14 | As a user, I want to browse communities so that I can discover new interests | **Given** I'm on the communities page<br>**When** the page loads<br>**Then** I see a list of communities<br>**And** I can filter by category<br>**And** I can search by name<br>**And** I see member count for each | [Figma](#) | Sort by popularity | Web/Mobile | - |
| US-15 | As a user, I want to join a community so that I can participate | **Given** I'm viewing a community I haven't joined<br>**When** I click "Join"<br>**Then** the button changes to "Joined"<br>**And** the member count increases<br>**And** the community appears in my feed | [Figma](#) | Optimistic update | Web/Mobile | - |

### Social Features

| ID | User Story | Acceptance Criteria | Design | Notes | Platform | JIRA |
|----|------------|---------------------|--------|-------|----------|------|
| US-16 | As a user, I want to see a personalized home feed so that I can discover relevant content | **Given** I'm logged in<br>**When** I navigate to home<br>**Then** I see threads from communities I've joined<br>**And** I see threads from users I follow<br>**And** content is sorted by my selected preference | [Figma](#) | Algorithm TBD | Web/Mobile | - |
| US-17 | As a user, I want to follow another user so that I can see their content | **Given** I'm viewing another user's profile<br>**When** I click "Follow"<br>**Then** the button changes to "Following"<br>**And** their threads appear in my feed<br>**And** they receive a notification | [Figma](#) | Show follower count | Web/Mobile | - |
| US-18 | As a user, I want to bookmark a thread so that I can save it for later | **Given** I'm viewing a thread<br>**When** I click the bookmark icon<br>**Then** the icon is highlighted<br>**And** the thread appears in my bookmarks<br>**And** I can access bookmarks from my profile | [Figma](#) | Sync across devices | Web/Mobile | - |

### Notifications

| ID | User Story | Acceptance Criteria | Design | Notes | Platform | JIRA |
|----|------------|---------------------|--------|-------|----------|------|
| US-19 | As a user, I want to receive notifications so that I stay informed of activity | **Given** someone interacts with my content<br>**When** the interaction occurs<br>**Then** I receive a real-time notification<br>**And** the notification bell shows a badge<br>**And** clicking opens the notification panel | [Figma](#) | Use WebSocket | Web/Mobile | - |
| US-20 | As a user, I want to view and manage notifications so that I can stay organized | **Given** I have notifications<br>**When** I open the notification panel<br>**Then** I see all notifications sorted by date<br>**And** I can mark individual as read<br>**And** I can mark all as read<br>**And** read notifications are visually distinct | [Figma](#) | Paginate after 50 | Web/Mobile | - |

### Moderation

| ID | User Story | Acceptance Criteria | Design | Notes | Platform | JIRA |
|----|------------|---------------------|--------|-------|----------|------|
| US-21 | As a user, I want to report content so that I can flag rule violations | **Given** I'm viewing a thread or comment<br>**When** I click "Report"<br>**Then** a modal opens with report reasons<br>**And** I can select a reason and add details<br>**And** upon submit, the report is logged<br>**And** I see a confirmation | [Figma](#) | Prevent duplicate reports | Web/Mobile | - |
| US-22 | As a moderator, I want to pin a thread so that important content stays visible | **Given** I'm a community moderator viewing a thread<br>**When** I click "Pin Thread"<br>**Then** the thread is pinned to the top of the community<br>**And** a pin icon is displayed<br>**And** the pin can be removed | [Figma](#) | Max 3 pins per community | Web/Mobile | - |
| US-23 | As a moderator, I want to lock a thread so that I can prevent further comments | **Given** I'm a community moderator viewing a thread<br>**When** I click "Lock Thread"<br>**Then** new comments are disabled<br>**And** a lock icon is displayed<br>**And** existing comments remain visible | [Figma](#) | Show lock reason | Web/Mobile | - |

---

## Analytics & Tracking

### Event Tracking Requirements

| Event Name | Trigger | Page | Parameters | Purpose |
|------------|---------|------|------------|---------|
| `user_signup` | Account creation complete | Onboarding | `auth_provider`, `referral_source` | Track acquisition |
| `user_login` | Successful login | Login | `auth_provider` | Track engagement |
| `thread_created` | Thread published | Create Thread | `community_id`, `has_media`, `word_count` | Content creation metrics |
| `thread_viewed` | Thread page loaded | Thread Detail | `thread_id`, `community_id`, `source` | Content consumption |
| `comment_created` | Comment submitted | Thread Detail | `thread_id`, `is_reply`, `depth` | Engagement metrics |
| `vote_cast` | Upvote/downvote clicked | Various | `content_type`, `vote_type`, `content_id` | Engagement quality |
| `community_joined` | Join button clicked | Community | `community_id` | Growth metrics |
| `community_created` | Community creation complete | Create Community | `category` | Platform expansion |
| `notification_clicked` | Notification opened | Notification Panel | `notification_type` | Re-engagement |
| `search_performed` | Search submitted | Search | `query`, `result_count` | Discovery patterns |

### Sample Event Structures

**User Signup Event:**
```json
{
  "event": "user_signup",
  "timestamp": "2026-02-07T23:00:00Z",
  "user_id": "usr_abc123",
  "properties": {
    "auth_provider": "google",
    "referral_source": "organic",
    "device_type": "mobile",
    "platform": "web"
  }
}
```

**Thread Created Event:**
```json
{
  "event": "thread_created",
  "timestamp": "2026-02-07T23:15:00Z",
  "user_id": "usr_abc123",
  "properties": {
    "thread_id": "thr_xyz789",
    "community_id": "com_def456",
    "has_media": true,
    "media_count": 2,
    "word_count": 250,
    "title_length": 45
  }
}
```

**Comment Created Event:**
```json
{
  "event": "comment_created",
  "timestamp": "2026-02-07T23:20:00Z",
  "user_id": "usr_abc123",
  "properties": {
    "comment_id": "cmt_ghi012",
    "thread_id": "thr_xyz789",
    "is_reply": true,
    "parent_comment_id": "cmt_jkl345",
    "depth": 3,
    "word_count": 75
  }
}
```

**Vote Cast Event:**
```json
{
  "event": "vote_cast",
  "timestamp": "2026-02-07T23:25:00Z",
  "user_id": "usr_abc123",
  "properties": {
    "content_type": "thread",
    "content_id": "thr_xyz789",
    "vote_type": "upvote",
    "previous_vote": null,
    "current_score": 42
  }
}
```

---

## Open Questions

| # | Question | Owner | Status | Target Date | Resolution |
|---|----------|-------|--------|-------------|------------|
| 1 | What sorting algorithm should "Hot" use? | Tech Lead | Open | [TBD] | Consider Reddit's algorithm or custom |
| 2 | Should we implement email notifications for MVP? | Product Owner | Open | [TBD] | May defer to MVP 2 |
| 3 | What is the maximum thread content length? | Product Owner | Open | [TBD] | Suggest 40,000 chars |
| 4 | Should community admins be able to customize theme colors? | Design Lead | Open | [TBD] | May defer to MVP 2 |
| 5 | What rate limits should we implement? | Tech Lead | Open | [TBD] | Suggest 10 threads/hour, 100 comments/hour |
| 6 | How should we handle NSFW content? | Product Owner | Open | [TBD] | Need policy decision |
| 7 | Should users be able to delete their accounts? | Product Owner | Open | [TBD] | GDPR compliance consideration |

---

## Notes & Considerations

### Technical Considerations

| Area | Consideration | Recommendation |
|------|---------------|----------------|
| **Performance** | Rich text editor bundle size | Lazy load Tiptap, code-split editor |
| **Performance** | Comment tree rendering | Virtualize deep threads, collapse at depth 5+ |
| **Scalability** | Hot post calculations | Use Redis for caching, async updates |
| **Security** | XSS in user content | Sanitize HTML output, CSP headers |
| **Security** | Rate limiting | Implement per-user and per-IP limits |
| **SEO** | Thread discoverability | SSR, structured data, Open Graph |
| **Accessibility** | Screen reader support | Proper ARIA labels, focus management |

### Business Considerations

| Area | Consideration | Recommendation |
|------|---------------|----------------|
| **Moderation** | Scale of moderation needs | Start with community-led, add tools iteratively |
| **Legal** | User-generated content liability | Clear ToS, DMCA process |
| **Growth** | Initial community seeding | Partner with niche communities for launch |
| **Monetization** | Future revenue model | Build infrastructure for premium features |

### Migration Notes

N/A - New platform, no migration required.

---

## Appendix

### References

| Document | Description | Link |
|----------|-------------|------|
| Product Brief | Executive summary of KasKuz | `prompter/kaskuz/product-brief.md` |
| Requirements | Technical requirements document | `requirements.md` |
| Prisma Schema | Database model definitions | [TBD] |
| Design System | Component library documentation | [TBD] |
| API Specification | OpenAPI/Swagger documentation | [TBD] |

### Glossary

| Term | Definition |
|------|------------|
| **Thread** | A user-created post containing a title and content, the primary unit of discussion |
| **Comment** | A response to a thread or another comment, supporting nested threading |
| **Community** | A sub-section of the platform focused on a specific topic, managed by admins/mods |
| **Karma** | Reputation points earned through upvotes on threads and comments |
| **Upvote/Downvote** | Mechanism for users to indicate content quality, affects karma and ranking |
| **Glassmorphism** | UI design trend featuring semi-transparent elements with blur effects |
| **Feed** | Aggregated view of content from followed communities and users |
| **SSR** | Server-Side Rendering, pre-rendering HTML on the server for SEO and performance |
| **MAU/DAU** | Monthly Active Users / Daily Active Users |

---

*Document generated: February 7, 2026*
