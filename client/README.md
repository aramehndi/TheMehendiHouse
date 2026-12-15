# MehandiHouse Frontend — Step 4

Step 4 adds a multi-step frontend booking wizard:
1. Select service
2. Select package
3. Choose event type, date, time and guest count
4. Choose an artist and enter event location
5. Enter contact details, review estimate and select payment preference
6. View a demo confirmation reference

## Run
```bash
npm install
npm run dev
```
Open `http://localhost:5173/booking`.

## Demo limitations
No backend/database persistence, real availability checking, authentication, notifications or payment gateway is connected. The confirmation is stored temporarily in browser `sessionStorage`. All pricing and availability are sample frontend values; production must validate and recalculate everything on the server.


## Step 5 — Customer authentication (frontend demo)

New routes: `/register`, `/login`, `/dashboard`, `/dashboard/bookings`, `/dashboard/profile`, `/dashboard/addresses`, `/dashboard/reviews`, and `/dashboard/notifications`. Customer pages are protected and send signed-out visitors to login. Register/login form validation, show/hide password, profile edits, account menu and sign out are included.

**Important security limitation:** this is only a UI prototype. Demo user records (including passwords) are stored in browser `localStorage`, so use fake details only. Do not use real passwords or deploy this as production authentication. The next backend step should replace this with server-side password hashing, MongoDB, secure sessions or short-lived access tokens, and proper authorization. Booking drafts are not yet securely linked to customer accounts.

Run with `npm install` then `npm run dev`.


## Step 6 — Backend foundation

The Express + MongoDB backend is in the `backend/` folder. Follow `backend/README.md` to configure your own `.env` and run the API. The frontend and backend run in separate terminals.
