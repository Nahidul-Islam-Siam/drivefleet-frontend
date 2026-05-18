# DriveFleet

Live site URL: Add your deployed client URL here.

DriveFleet is a full-stack car rental platform where users can explore cars, book vehicles, and manage their own listings.

## Features

- Explore all rental cars with search by car name and filter by car type.
- View detailed car information including price, seat capacity, location, availability, and description.
- Secure login and registration with Better Auth, plus protected server APIs using HTTPOnly JWT cookies.
- Add, update, and delete personal car listings from a private owner dashboard.
- Book cars with driver preference and special notes, then manage bookings from a private page.
- Responsive layout for mobile, tablet, and desktop screens.

## Environment Variables

Create `.env.local` from `.env.example`:

```env
NEXT_PUBLIC_SERVER_URL=http://localhost:5000
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=replace_with_a_long_random_secret
MONGODB_URI=your_mongodb_connection_string_here
GOOGLE_CLIENTID=your_google_client_id_here
GOOGLE_SECRET=your_google_client_secret_here
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Main Routes

- `/` - home page with banner, available cars, and static sections
- `/cars` - explore cars with search and filter
- `/cars/:id` - car details and booking form
- `/add-car` - private add car page
- `/my-added-cars` - private owner listing management
- `/my-bookings` - private booking management
- `/login` and `/signup` - authentication pages
