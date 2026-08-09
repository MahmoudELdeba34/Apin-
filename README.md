# 👑 ALPINE — Luxury Timepieces & Horology Store

[![Angular](https://img.shields.io/badge/Angular-19.2.0-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![NodeJS](https://img.shields.io/badge/Node.js-20.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.18-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

**Alpine** is a state-of-the-art, high-end e-commerce platform crafted for luxury wristwatches and horological masterpieces. Built with a sleek **Minimalist Monochrome Aesthetics (Black & White)**, real-time security validation, convertible product package configurators, and 100% full-stack Vercel serverless readiness.

---

## ✨ Key Features & Experience

### ⌚ 1. Dual-Level Brand & Model Hierarchy Filtering
- **Brand Categorization**: Dedicated pills to filter by luxury watchmakers (**Rolex**, **MINI FOCUS**, **Audemars Piguet x Swatch**, **Limited Editions**).
- **Sub-Model Precision**: Select **Rolex** to immediately filter across iconic model types:
  - 🔵 **Land-Dweller 42** (High-legibility dual-bezel explorer)
  - 🏎️ **Cosmograph Daytona** (Tachymetric chronograph)
  - 🌊 **Submariner Date** (Iconic diver's watch with Cerachrom bezel)
  - 🦇 **GMT-Master II (Batman)** (Dual time-zone blue/black ceramic bezel)
  - ✨ **Datejust 36** (Fluted bezel with Cyclops lens)
  - 🏔️ **Explorer 36** (Everest luminescent dial)
  - 👑 **Day-Date 40** (18 ct yellow gold President wrist watch)
  - ⏱️ **MINI FOCUS Stainless Chronograph** (Multi-color dial gallery: Black/Gold, Royal Blue, Emerald Green)

### 🎗️ 2. Convertible Design & Strap Package Configurator
- Specialized luxury configurator for multi-wear timepieces like **Royal Pop OTTO ROSSO**:
  - 🔑 **Bag Charm / Pocket Watch Edition** (95,000 EGP)
  - ⌚ **Watch + Original Pink Leather Strap Bundle** (115,000 EGP)
  - 🎗️ **Original Pink Calfskin Leather Strap Only** (25,000 EGP)
- Dynamic gallery and main stage images update interactively upon package selection.

### 🔒 3. Real-Time Strict Data Validation & Security
- **Strict Mobile Verification**: Enforces 11-digit valid Egyptian phone numbers starting with `010`, `011`, `012`, or `015`.
- **Street Address Integrity**: Rejects fake or empty text submissions; requires min 8 detailed characters.
- **Backend Protection**: Node Express middleware returns `400 Bad Request` if unvalidated fields attempt payload submission.

### 💳 4. Cash on Delivery (COD) & Interactive Credit Card Engine
- **Cash on Delivery Primacy**: Pre-selected default payment method tailored for the Egyptian luxury market (`⭐️ RECOMMENDED - 100% Risk-Free Inspection on Delivery`).
- **Interactive Card Engine**: Instant brand auto-detection (`VISA`, `MASTERCARD`, `MEEZA`), real-time formatting, and 3D Secure SMS OTP Verification Modal.

### 📢 5. Continuous 360° Infinite Marquee Ticker
- Top announcement bar powered by smooth CSS keyframe animations featuring promo code **`ALPINE20`** (20% Off), Swiss warranty guarantees, and express shipping perks with hover-pause functionality.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | **Angular 19** (Standalone Components, Signals, Computed, RxJS) |
| **Icons & Aesthetics** | **Lucide Angular**, Custom Modular Scss Design Tokens |
| **Backend Runtime** | **Node.js** & **Express.js** REST API |
| **Database** | **SQLite3** (Auto-migration & Serverless In-Memory Sync) |
| **Serverless Integration** | **Vercel Serverless Functions** (`api/index.js`) |
| **Containerization** | **Docker** & **Render.yaml** Multi-stage builds |

---

## 🚀 Quick Start & Local Setup

### Prerequisites
- **Node.js** v18.x or v20.x
- **npm** v9.x or higher

### Installation

1. **Clone repository**:
   ```bash
   git clone https://github.com/your-username/alpine.git
   cd alpine
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run local development server (Frontend + Backend concurrently)**:
   ```bash
   npm run start
   ```
   - **Frontend App**: `http://localhost:4200`
   - **Backend API**: `http://localhost:3000/api`

---

## 🔑 Admin Credentials & Promo Codes

- **Admin Login Email**: `admin@alpine.com`
- **Admin Password**: `admin123`
- **Promo Code**: `ALPINE20` (Grants 20% Instant Discount)

---

## 🌐 Production Deployment

### Option 1: 1-Click Dual Vercel Deployment (Recommended)
This repository is configured out-of-the-box for **Vercel**:
1. Push code to your **GitHub** repository.
2. Import project into **[Vercel.com](https://vercel.com)**.
3. Vercel automatically detects `vercel.json` and deploys both the Angular Frontend and Serverless Node API under a single unified URL!

### Option 2: Docker Container Deployment
Build and run with Docker:
```bash
docker build -t alpine-store .
docker run -p 3000:3000 alpine-store
```

---

## 📜 License
Distributed under the **MIT License**. See `LICENSE` for more information.

---

<p center>
  Crafted with ❤️ for <strong>Alpine Luxury Timepieces</strong>
</p>
