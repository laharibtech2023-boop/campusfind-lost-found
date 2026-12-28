# CampusFind Lost & Found

# Project: CampusFind – Smart Campus Lost & Found Platform

Build a complete, modern, responsive web application called **CampusFind**, a centralized Lost and Found platform for college and university campuses.

## 1. Project Objective

Students and faculty should be able to report lost belongings, post found items, browse available listings, submit ownership claims, and communicate through a simple, organized interface.

The application should feel like a real production-ready campus platform, not a generic template.

## 2. Technology Stack

Use:
- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide React icons
- React Router
- TanStack Query where appropriate

Use reusable components and a clean folder structure.

**Important:** Build the frontend independently. Do not connect Supabase, Firebase, external databases, paid APIs, or external AI services. We will implement our own FastAPI backend and integrations later.

Use realistic mock data and a clearly separated mock data/service layer.

## 3. Design and Branding

Create a premium, modern university-platform design.

Design direction:
- Clean, minimal, professional interface.
- Navy blue, white, and subtle light-blue accents.
- Soft shadows and rounded cards.
- Consistent spacing and typography.
- Modern dashboard layout.
- Responsive design for desktop, tablet, and mobile.
- Light and dark mode.
- Smooth but subtle animations.
- Proper loading, empty, success, and error states.

Avoid excessive gradients, unnecessary animations, and clutter.

## 4. Main Pages

### A. Landing Page
- CampusFind branding and navigation.
- Hero section explaining the platform.
- Search bar for lost and found items.
- Browse Lost Items and Browse Found Items buttons.
- Recently reported items.
- How it works section.
- Platform statistics.
- Safety guidelines.
- Footer with navigation and contact information.

### B. Authentication Pages
Create:
- Login page.
- Student registration page.
- Forgot password page.
- Profile completion page.

For now, use mock authentication services. Keep authentication logic separate so we can replace it with FastAPI JWT authentication later.

Support student and administrator UI roles.

### C. Student Dashboard
Display:
- Welcome section.
- Total lost reports.
- Total found reports.
- Active claims.
- Successfully reunited items.
- Recent activity.
- My recent listings.
- Quick action buttons.

### D. Browse Items Page
Create a searchable and filterable listing page.

Features:
- Lost / Found category selection.
- Search by item name or description.
- Filter by category.
- Filter by campus location.
- Filter by date.
- Sort by newest and oldest.
- Grid and list views.
- Item image, title, category, location, date, and status.
- Pagination or load-more functionality.

### E. Item Details Page
Display:
- Item photographs.
- Item title and description.
- Category.
- Location where it was lost or found.
- Date.
- Posted by information.
- Current status.
- Claim Item button for found items.
- Contact/report options.
- Related listings.

### F. Report Lost Item Page
Create a form containing:
- Item name.
- Category.
- Description.
- Last seen location.
- Date lost.
- Upload photographs.
- Additional identifying details.

Include validation and image preview.

### G. Report Found Item Page
Create a form containing:
- Item name.
- Category.
- Description.
- Found location.
- Date found.
- Upload photographs.
- Additional details.

Include validation and image preview.

### H. My Items Page
Allow students to view:
- My lost items.
- My found items.
- Pending claims.
- Approved claims.
- Reunited items.

Include edit and delete UI actions.

### I. Claims Management
Create a claim workflow:
- Submit ownership claim.
- Provide identifying details.
- View submitted claims.
- Display pending, approved, and rejected statuses.
- Show claim history.

### J. Notifications
Create a notification center with:
- New claim notifications.
- Claim approval/rejection updates.
- Item status updates.
- Mark as read.
- Mark all as read.

### K. User Profile
Display and edit:
- Profile picture.
- Full name.
- College email.
- Student ID.
- Department.
- Course/year.
- Phone number.
- My activity.

### L. Admin Dashboard
Create a separate administrator interface with:
- Total users.
- Total lost items.
- Total found items.
- Pending claims.
- Reunited items.
- Recent platform activity.
- User management UI.
- Item management UI.
- Claims review UI.
- Reports and moderation UI.

Use tables, charts, filters, and clear status indicators.

## 5. Item Categories

Include:
- Electronics
- Documents and ID Cards
- Bags
- Books and Stationery
- Clothing
- Accessories
- Keys
- Water Bottles
- Other

## 6. Application Navigation

Student navigation:
- Dashboard
- Browse Items
- Report Lost
- Report Found
- My Items
- Claims
- Notifications
- Profile

Administrator navigation:
- Dashboard
- Manage Items
- Manage Users
- Manage Claims
- Reports
- Settings

Use role-based navigation UI.

## 7. Mock Data

Create realistic sample listings such as:
- Black laptop bag.
- Blue water bottle.
- Student identity card.
- Wireless earbuds.
- Engineering notebook.
- House keys.

Create realistic sample users, claims, notifications, and dashboard statistics.

Keep mock data in separate files. Do not hardcode large datasets directly inside page components.

## 8. Architecture and Future Backend Integration

Prepare the project for integration with our own FastAPI backend.

Requirements:
- Create a centralized API client.
- Create separate service files for authentication, items, claims, users, notifications, and admin.
- Keep API base URL configurable using environment variables.
- Create TypeScript interfaces for all major entities.
- Keep mock services separate from future real API services.
- Use environment variables without exposing secrets.
- Do not mix API logic with UI components.

Expected future backend structure:
- FastAPI
- PostgreSQL
- SQLAlchemy
- JWT authentication
- Image/file upload
- Role-based authorization

Do not implement these backend features now.

## 9. AI Features – Future Integration Only

Keep the application architecture ready for future AI functionality, but do not implement AI now.

Potential future features:
- Image-based item matching.
- Similarity-based recommendations.
- AI-powered item descriptions.
- Duplicate listing detection.
- Smart search.

Do not create fake AI responses or pretend AI processing is working.

## 10. Quality Requirements

- Every visible navigation link should work.
- Every button should have a meaningful action.
- Forms should validate input.
- Use reusable components.
- Avoid duplicate components.
- Avoid unnecessary dependencies.
- Ensure responsive layouts.
- Add proper error and loading states.
- Ensure TypeScript builds without errors.
- Avoid placeholder sections that look unfinished.

## 11. Deliverables

Build the complete frontend application with:
1. All major pages.
2. Reusable components.
3. Responsive layouts.
4. Mock data and services.
5. TypeScript interfaces.
6. Centralized API architecture.
7. Clean project structure.
8. A professional, consistent design.

**Final instruction:** Prioritize a fully navigable, visually polished, functional frontend. Do not connect external backend services or implement AI. We will develop and integrate the FastAPI backend, PostgreSQL database, authentication, file storage, and AI features ourselves in the next development phase.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3f60943b-7991-5651-bf0d-bf822e368eb9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
