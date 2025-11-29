Steam FullStack — Redesign with Image-Download Script & Full Frontend Cart (Demo)
===================================================================================
This package includes:
- Updated frontend with detailed game info and full cart (client-side, persisted via localStorage).
- A download script `download_images.sh` that pulls official Steam header images into `assets/images`.
  Run: `bash download_images.sh` (or `sh download_images.sh`) on your machine to fetch the images.
- If you prefer, replace images manually by putting files named game1.jpg ... game6.jpg in assets/images.

Notes and next steps:
- The download script uses Steam's CDN header image URLs. These are public store assets; ensure you have permission for redistribution if you plan to ship the images.
- For a production integration:
  * Replace static `games` array with your backend API (fetch).
  * Implement server-side cart & payment gateway (Stripe/Paypal); the current checkout is a demo and only clears localStorage.
  * Add user authentication and order history.
