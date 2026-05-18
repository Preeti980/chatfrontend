# Realtime Chat Application

A full-stack realtime chat application built using Next.js, Node.js, Express, MongoDB, Socket.IO, RabbitMQ, Docker, and AWS EC2 deployment.

---

## Features

- User Authentication (Signup/Login)
- Realtime Messaging using Socket.IO
- Online/Offline User Status
- Typing Indicator
- Chat Sidebar
- JWT Authentication
- MongoDB Database Integration
- Cloudinary Image Upload
- RabbitMQ Integration
- PM2 Process Management
- Docker Container Setup
- AWS EC2 Deployment
- Responsive UI Design
- Dark Modern Chat Interface

---

## Tech Stack

### Frontend
- Next.js
- TypeScript
- Tailwind CSS
- React Context API
- Axios
- Socket.IO Client

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Socket.IO
- RabbitMQ
- Docker

### Deployment
- AWS EC2
- PM2
- Ubuntu Server

---

## Project Architecture

Frontend and backend are separated into microservices:

- User Service
- Chat Service
- Mail Service

Socket.IO is used for realtime communication between users.

RabbitMQ is used for message queue handling.

---

## Realtime Features

### Online Users
Displays currently active users in realtime.

### Typing Indicator
Shows when another user is typing.

### Live Messaging
Messages update instantly without page refresh.

---

## Deployment

The application is deployed on AWS EC2 using:

- PM2 for process management
- Docker for RabbitMQ container
- Ubuntu server configuration
- Environment variable management

---
<img width="1917" height="959" alt="Screenshot 2026-05-18 132116" src="https://github.com/user-attachments/assets/abfedef0-0c24-4c96-bc67-a28649ac4897" />
<img width="1912" height="974" alt="Screenshot 2026-05-18 131920" src="https://github.com/user-attachments/assets/74a32ea1-d5ff-463d-9105-6d4ef9476893" />
<img width="1914" height="905" alt="Screenshot 2026-05-18 131844" src="https://github.com/user-attachments/assets/917426e1-7196-4a65-8a8a-39c8b2c243c8" />

## Installation

### Clone Repository

```bash
git clone YOUR_GITHUB_LINK


This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
