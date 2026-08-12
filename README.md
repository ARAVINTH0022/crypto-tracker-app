# CryptoTracker - Real-Time Cryptocurrency Tracking Dashboard

A comprehensive Web3 cryptocurrency tracking application built with React, real-time CoinGecko API data, Grid vs List views, Coin comparison, 30-day historical price charts (Chart.js), mobile navigation drawer, and LocalStorage watchlist persistence for AccioJob Capstone evaluation.

## 🔗 Submission Links
- **GitHub Repository**: [https://github.com/ARAVINTH0022/crypto-tracker-app](https://github.com/ARAVINTH0022/crypto-tracker-app)
- **Live Deployed App**: [https://aravinth0022.github.io/crypto-tracker-app/](https://aravinth0022.github.io/crypto-tracker-app/)

## ✨ Key Features & Requirements Covered
1. **Landing Hero Page (Lectures 8–10)**: Hero section with stroked text animations, description, custom buttons, and floating phone mockup.
2. **Global Variables & Root Styling (Lecture 3)**: Dark mode theme with custom CSS variables, custom scrollbar (`::-webkit-scrollbar`), and text highlight selection (`::selection`).
3. **Header & MUI Drawer Navigation (Lectures 5 & 6)**: Responsive sticky header, brand logo `CryptoTracker.`, mobile hamburger menu icon, and sliding drawer.
4. **Custom Reusable Button Component (Lecture 7)**: Basic and outline button variants.
5. **CoinGecko API & Dashboard Views (Lectures 4, 11 & 12)**:
   - Fetches live crypto prices, 24h volume, and market caps from CoinGecko API (`/coins/markets`).
   - Search bar filtering coins by name or symbol.
   - Tabs Component toggling between Grid View cards and List View table rows.
   - Pagination component.
6. **Coin Detail Page & Charts**: Dynamic route `/coin/:id` displaying detailed metrics and 30-day historical price trend line chart (`Chart.js`).
7. **Compare & Watchlist Pages**: Side-by-side cryptocurrency comparison and browser LocalStorage watchlist persistence.
