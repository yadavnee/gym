# Neeraj Fitness — Full-Stack Gym & Coaching Platform

Full-stack fitness and gym web application built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 4**, **MongoDB (Mongoose)**, and **Google Gemini API** integration for structured workout & nutrition plans.

- **Repository:** [github.com/yadavnee/gym](https://github.com/yadavnee/gym)
- **Live URL:** [gym-neearj.vercel.app](https://gym-neearj.vercel.app) *(Note: Vercel Deployment Protection / Login gate must be disabled in Vercel Project Settings for public access)*

## Core Features
- Dark-theme dashboard & landing experience built with Tailwind CSS 4 and Framer Motion
- Gemini workout and meal plan endpoints backed by Mongoose models (`User`, `Workout`, `DietPlan`, `Contact`)
- JWT authentication (`jose` + `bcryptjs`) and interactive Recharts progress analytics

## Local Setup
```bash
git clone https://github.com/yadavnee/gym.git
cd gym
npm install
# Configure MONGODB_URI, JWT_SECRET, and GEMINI_API_KEY in .env.local
npm run dev
```

## Developer
**Neeraj Yadav** — B.Sc. Computer Science (2024–2027), Thakur College of Science & Commerce, Mumbai  
[GitHub](https://github.com/yadavnee) · [LinkedIn](https://www.linkedin.com/in/neeraj-yadav-a53a84458/) · [neerajjyadavv11@gmail.com](mailto:neerajjyadavv11@gmail.com)
