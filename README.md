# Move to Impact website

Next.js, exported as a plain static site.

    npm install
    npm run dev       # local development at http://localhost:3000
    npm run build     # writes the finished site to /out, ready for any web host

## Editing

Edition stories, phone numbers, prizes and gift costs are all in `src/lib/site.ts`.
Photos are in `public/images`. Gallery photos and their captions are listed in `src/lib/photos.json`. The official logo as a vector is `public/logo.svg`.

## Before launch

- Set the real domain in `src/lib/site.ts` (`url`). Link previews depend on it.
- Confirm that the WhatsApp number in the same file is active on WhatsApp.
# movetoimpact
