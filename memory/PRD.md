# shifty/shop — PRD

## Original Problem Statement
"a website that sells things and also has my discord invite link"

## User Choices
- **Products**: Digital goods (placeholder catalog seeded; admin can CRUD)
- **Payment**: Cashapp cashtag `$mike2shifty2` — buyer screenshots payment then opens a ticket in Discord
- **Discord**: https://discord.gg/6MQsDPwQCe
- **Admin Panel**: Yes — at `/admin` (admin: `respectrice97@gmail.com` / `Fatfat2011`)
- **Aesthetic** (refined mid-build): Coding/terminal background with falling code rain, black & white monochrome with cashapp-green + discord-blurple accents

## Architecture
- **Backend**: FastAPI + Motor + MongoDB. JWT auth (Bearer in Authorization header, 7-day expiry) with bcrypt password hashing. Admin seeded from env on startup.
- **Frontend**: React 19 + react-router 7 + Tailwind, custom CSS for the brutalist/terminal aesthetic, sonner toasts, react-icons, react-fast-marquee, animated `<canvas>` code rain.
- **Data**: `users`, `products` MongoDB collections. UUIDs as `id` (no ObjectId serialization concerns).

## Implemented (Feb 22, 2026)
- Public storefront with hero, mock terminal panel, marquee ticker, products grid, 3-step "How to Order" section, footer
- Buy Modal with Cashapp cashtag copy + open-cashapp link + Discord ticket CTA
- Admin login at `/admin/login` (JWT in localStorage)
- Admin dashboard at `/admin` with full CRUD (create/edit/delete products)
- 4 seeded default products
- `/api/config` endpoint serving cashtag + discord URL
- Code rain animated background canvas
- Test credentials saved at `/app/memory/test_credentials.md`

## Backlog (Next Phase)
- P1: Featured/sold-out badges & stock count
- P1: Categories/filter on storefront
- P1: Image upload (object storage) instead of URL paste
- P2: Discount codes / bundles
- P2: Order history per Discord username (manual tag by admin)
- P2: Email/Discord webhook on new "buy" intent
