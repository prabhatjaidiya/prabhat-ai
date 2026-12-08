import "dotenv/config";
import mongoose from "mongoose";

import Profile from "../models/Profile.js";
import Skill from "../models/Skill.js";
import Project from "../models/Project.js";
import Learning from "../models/Learning.js";

const seedProfile = async (): Promise<void> => {
    try {
        const mongoURI = process.env.MONGODB_URI;

        if (!mongoURI) {
            throw new Error("MONGODB_URI is not defined");
        }

        await mongoose.connect(mongoURI);
        console.log("MongoDB connected");

        // 1. Profile: update existing record instead of deleting it.
        await Profile.updateOne(
            {},
            {
                $set: {
                    name: "Prabhat Jaidiya",
                    role: "Aspiring Full-Stack Developer",
                    bio:
                        "B.Sc Mathematical Science graduate and aspiring Full-Stack Developer building projects with React, Node.js, Express, MongoDB, and modern web technologies.",
                    education: [
                        {
                            degree: "B.Sc Mathematical Science",
                            institution: "PGDAV College",
                            university: "University of Delhi",
                            status: "Completed",
                        },
                    ],
                },
            },
            { upsert: true }
        );

        console.log("Profile updated");

        // 2. Skills: upsert each skill using its name.
        const skills = [
            { name: "HTML", category: "Frontend", level: "Intermediate" },
            { name: "CSS", category: "Frontend", level: "Intermediate" },
            { name: "JavaScript", category: "Programming", level: "Intermediate" },
            { name: "TypeScript", category: "Programming", level: "Beginner" },
            { name: "React", category: "Frontend", level: "Intermediate" },
            { name: "Tailwind CSS", category: "Frontend", level: "Intermediate" },
            { name: "Node.js", category: "Backend", level: "Beginner" },
            { name: "Express.js", category: "Backend", level: "Beginner" },
            { name: "MongoDB", category: "Database", level: "Beginner" },
            { name: "Mongoose", category: "Database", level: "Beginner" },
            { name: "Git", category: "Tools", level: "Intermediate" },
            { name: "GitHub", category: "Tools", level: "Intermediate" },
        ];

        for (const skill of skills) {
            await Skill.updateOne(
                { name: skill.name },
                { $set: skill },
                { upsert: true }
            );
        }

        console.log("Skills updated");

        // 3. Projects: keep descriptions grounded in verified work.

        const projects = [
            {
                title: "Job Tracker",
                description:
                    "A full-stack job application management platform built to organize job and internship applications, track application statuses, and streamline the job search process. Features a React-based frontend with data fetching and routing, alongside a secure REST API with JWT authentication and MongoDB persistence.",
                technologies: [
                    "React",
                    "Vite",
                    "Tailwind CSS",
                    "React Router",
                    "TanStack Query",
                    "Node.js",
                    "Express",
                    "TypeScript",
                    "MongoDB",
                    "Mongoose",
                    "JWT",
                    "bcrypt",
                ],
                githubUrl:
                    "https://github.com/prabhatjaidiya/job-tracker",
                liveUrl:
                    "https://job-tracker-frontend-26wf.onrender.com",
                featured: true,
            },
            {
                title: "Weather App",
                description:
                    "A responsive Progressive Web App delivering real-time weather information, air quality data, weather alerts, and forecasts. Includes city search, current-location weather, hourly and five-day forecasts, interactive charts, favorites, recent searches, and offline-ready PWA functionality.",
                technologies: [
                    "React",
                    "JavaScript",
                    "Vite",
                    "Tailwind CSS",
                    "Recharts",
                    "OpenWeather API",
                    "PWA",
                    "vite-plugin-pwa",
                    "Service Worker",
                    "LocalStorage",
                    "ESLint",
                ],
                githubUrl:
                    "https://github.com/prabhatjaidiya/Weather-App",
                liveUrl:
                    "https://weather-app-7cfd.vercel.app/",
                featured: true,
            },
            {
                title: "Expense Tracker",
                description:
                    "A personal finance management application for tracking transactions, monitoring spending, managing budgets, and visualizing financial insights. Includes authentication, profile management, dark mode, notifications, interactive analytics, CSV/PDF exports, persistent local data, and a public demo mode.",
                technologies: [
                    "React",
                    "Vite",
                    "Tailwind CSS",
                    "React Router DOM",
                    "Context API",
                    "Recharts",
                    "Lucide React",
                    "React Icons",
                    "React Datepicker",
                    "React Toastify",
                    "PapaParse",
                    "jsPDF",
                    "jsPDF AutoTable",
                    "html2canvas",
                    "LocalStorage",
                ],
                githubUrl:
                    "https://github.com/prabhatjaidiya/Expense-Tracker",
                liveUrl:
                    "https://expense-tracker-lovat-pi.vercel.app/",
                featured: true,
            },
            {
                title: "Personal Portfolio",
                description:
                    "A personal developer portfolio showcasing projects, technical skills, and full-stack development experience. Features a modern dark editorial aesthetic, reusable React components, responsive layouts, interactive project showcases, and scroll-driven animations designed to create an immersive browsing experience.",
                technologies: [
                    "React",
                    "JavaScript",
                    "Vite",
                    "Tailwind CSS",
                    "GSAP",
                    "ScrollTrigger",
                    "@gsap/react",
                    "Motion",
                    "React Icons",
                    "Git",
                    "GitHub",
                    "Vercel",
                ],
                githubUrl:
                    "https://github.com/prabhatjaidiya/portfolio",
                liveUrl:
                    "https://portfolio-mocha-xi-f9ohsuh54e.vercel.app/",
                featured: true,
            },
            {
                title: "ShopSphere",
                description:
                    "A deployed, full-stack e-commerce platform featuring product discovery, user authentication, role-based authorization, cart and wishlist management, address handling, checkout, customer order pages, and Razorpay payment integration. The application supports separate customer and admin experiences, with secure backend APIs and MongoDB persistence. Includes admin product and order management, inventory handling, search and filtering, security validation, testing, production deployment, and final QA. The complete 28-day roadmap is finished, and the live application has been released.",
                technologies: [
                    "React",
                    "TypeScript",
                    "Vite",
                    "Tailwind CSS",
                    "React Router",
                    "TanStack Query",
                    "Node.js",
                    "Express",
                    "MongoDB",
                    "Mongoose",
                    "JWT",
                    "bcrypt",
                    "REST API",
                    "Razorpay",
                ],
                githubUrl:
                    "https://github.com/prabhatjaidiya/shopsphere",
                liveUrl:
                    "https://shopsphere-coral-rho.vercel.app/",
                featured: true,
            },
            {
                title: "Prabhat AI",
                description:
                    "A deployed personal AI agent designed to answer questions about Prabhat Jaidiya's background, skills, projects, and learning journey. Built with the Google Gemini API and a custom RAG pipeline, it combines embeddings, vector similarity search, structured knowledge retrieval, conversation memory, document processing, GitHub integration, and learning progress tracking. Includes context-aware responses, prompt-injection guardrails, input validation, bounded conversation history, a polished chat interface, live GitHub data, and production deployment.",
                technologies: [
                    "TypeScript",
                    "Node.js",
                    "Express",
                    "MongoDB",
                    "Mongoose",
                    "Google Gemini API",
                    "@google/genai",
                    "gemini-embedding-001",
                    "Embeddings",
                    "Vector Search",
                    "Cosine Similarity",
                    "RAG",
                    "Conversation Memory",
                    "REST API",
                    "React",
                    "Vite",
                    "Tailwind CSS",
                    "Vercel",
                    "Render",
                ],
                githubUrl:
                    "https://github.com/prabhatjaidiya/prabhat-ai",
                liveUrl:
                    "https://prabhat-ai.vercel.app",
                featured: true,
            },
        ];

        for (const project of projects) {
            const { title, ...projectData } = project;

            await Project.updateOne(
                { title },
                { $set: projectData, $setOnInsert: { title } },
                { upsert: true }
            );
        }

        console.log("Projects updated");

        // 4. Learning roadmaps: synchronize confirmed progress.
        const learning = [
            {
                topic: "System Design — Phase 1: Fundamentals",
                description:
                    "Days 1-21. Learn system design fundamentals, requirements gathering, client-server architecture, HTTP, DNS, TCP/IP, monolith vs microservices, REST APIs, authentication, SQL vs NoSQL, database schemas, indexing, and normalization.",
                status: "In Progress",
                progress: 5,
            },
            {
                topic: "System Design — Phase 2: Core Building Blocks",
                description:
                    "Days 22-42. Learn load balancing, reverse proxies, horizontal and vertical scaling, caching, Redis, CDN, message queues, Kafka, RabbitMQ, API gateways, rate limiting, and background jobs.",
                status: "Not Started",
                progress: 0,
            },
            {
                topic: "System Design — Phase 3: Distributed Systems",
                description:
                    "Days 43-63. Learn distributed systems, CAP theorem, consistency models, eventual consistency, database replication, sharding, partitioning, quorum reads and writes, distributed transactions, Saga pattern, idempotency, and retries.",
                status: "Not Started",
                progress: 0,
            },
            {
                topic: "System Design — Phase 4: Advanced System Design",
                description:
                    "Days 64-84. Learn WebSockets, Server-Sent Events, long polling, event-driven architecture, CQRS, event sourcing, distributed locks, fault tolerance, circuit breakers, bulkheads, observability, logging, metrics, and tracing.",
                status: "Not Started",
                progress: 0,
            },
            {
                topic: "System Design — Phase 5: Real-World Designs & Interviews",
                description:
                    "Days 85-112. Design URL Shortener, Pastebin, File Storage, Chat Application, Notification System, E-commerce, Payment System, Ride-Hailing System, Video Platform, Social Media Feed, and Real-Time Collaboration Platform. Practice requirements, traffic estimation, APIs, database schemas, HLD, LLD, bottlenecks, scalability, reliability, and interview trade-offs.",
                status: "Not Started",
                progress: 0,
            },
            {
                topic: "Real-Time Collaboration Platform",
                description:
                    "Build a full-stack real-time collaboration platform. Learn and implement shared workspaces, user authentication, real-time updates, collaborative editing, task management, WebSockets, database persistence, and scalable architecture. Follow the dedicated 28-day project roadmap with 4 hours of work per day.",
                status: "Not Started",
                progress: 0,
            },
            {
                topic: "Chatting Application",
                description:
                    "Build a full-stack real-time chatting application. Learn and implement user authentication, one-to-one messaging, group chats, WebSockets, message persistence, online/offline presence, typing indicators, message delivery status, notifications, and scalable chat architecture.",
                status: "Not Started",
                progress: 0,
            },
            {
                topic: "Node.js → MERN Roadmap",
                description:
                    "Completed the full 42-day Node.js → MERN roadmap. Covered Node.js fundamentals, Express.js, REST APIs, MongoDB, Mongoose, authentication, authorization, backend security, production architecture, and React-to-Node.js integration. All 42 days are complete.",
                status: "Completed",
                progress: 100,
            },
            {
                topic: "ShopSphere",
                description:
                    "A completed 28-day full-stack e-commerce project using React, TypeScript, Tailwind CSS, Node.js, Express, MongoDB, and Mongoose. Completed product discovery, product APIs, authentication, role-based authorization, cart and wishlist functionality, frontend-backend integration, checkout, order management, customer order pages, Razorpay test payment integration, admin product and order management, inventory, search and filters, security and validation, testing, performance cleanup, deployment preparation, live frontend and backend deployment, portfolio presentation, and final QA/release. ShopSphere is deployed and the full 28-day roadmap is complete.",
                status: "Completed",
                progress: 100,
            },
            {
                topic: "Prabhat AI",
                description:
                    "A completed 28-day project-based learning journey to build and deploy a personal AI agent using TypeScript, Node.js, MongoDB, and the Google Gemini API. Completed structured knowledge retrieval, embeddings, vector search, RAG, conversation memory, document processing, GitHub integration, learning progress retrieval, context-aware responses, security guardrails, agent testing, professional chat UI, portfolio integration, GitHub live data, security improvements, deployment, portfolio polish, final QA, and README documentation. The frontend is deployed on Vercel and the backend on Render. All 28 days are complete.",
                status: "Completed",
                progress: 100,
            },
        ];

        for (const item of learning) {
            const { topic, ...learningData } = item;

            await Learning.updateOne(
                { topic },
                { $set: learningData, $setOnInsert: { topic } },
                { upsert: true }
            );
        }

        console.log("Learning roadmaps updated");
        console.log("Seed synchronization completed successfully");
    } catch (error) {
        console.error("Seed synchronization failed:", error);
        process.exitCode = 1;
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
            console.log("MongoDB disconnected");
        }
    }
};

void seedProfile();