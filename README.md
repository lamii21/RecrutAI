# RecrutAI

A recruitment platform prototype: recruiters publish job offers and follow candidates through a hiring pipeline, and candidates apply, track their applications and take AI-assisted interviews.

The project is a **TypeScript monorepo** (Turborepo + pnpm) with a Next.js front end and five Express microservices that share one Prisma data model.

> **Status: prototype.** The architecture, data model, pages and service APIs are in place. The AI parts are simulated for now: the job-matching score is a placeholder and the interview assistant asks follow-up questions from a keyword-based question bank. Connecting them to an LLM is the next step.

## Architecture

```
apps/
├── web/                 Next.js 16 front end (candidate, recruiter, admin spaces)
├── auth-service/        :3001  register, login, refresh tokens (JWT, bcrypt)
├── user-service/        :3002  profiles, CV upload
├── jobs-service/        :3003  job offers, applications, pipeline stages, matching
├── interview-service/   :3004  real-time interview sessions (Socket.IO, RabbitMQ)
└── admin-service/       :3005  platform metrics, audit log

packages/
├── database/            Prisma schema (PostgreSQL) and client
├── shared-types/        Types shared across services
├── shared-validators/   Zod schemas shared by the front end and the services
├── ui/                  Shared React components
├── eslint-config/
└── typescript-config/
```

**Infrastructure** (`docker-compose.yml`): PostgreSQL 15, MongoDB 6, Redis 7 (match-score cache), RabbitMQ 3.

## Features

**Candidates**
- Register, verify email, log in
- Browse job offers and apply
- Track applications and progress
- Take an interview session and read the interview report

**Recruiters**
- Create and edit job offers
- Kanban hiring pipeline with drag and drop (dnd-kit), stage changes per application
- Interview scenarios

**Admins**
- Dashboard with platform metrics and an audit log

## Data model

16 Prisma models, including `User`, `CandidateProfile`, `RecruiterProfile`, `JobOffer`, `Application`, `PipelineStage`, `InterviewSession`, `InterviewQuestion`, `InterviewAnswer`, `InterviewReport`, `Scenario`, `QuestionLibrary`, `Badge`, `Subscription` and `AuditLog`, with role, application-status and session-status enums.

## Tech stack

- **Front end:** Next.js 16, React 19, TypeScript, Tailwind CSS, Zustand, React Hook Form + Zod, Recharts, Framer Motion
- **Services:** Node.js, Express, JWT, Passport, Socket.IO, amqplib
- **Data:** PostgreSQL with Prisma, Redis, MongoDB, RabbitMQ
- **Tooling:** Turborepo, pnpm workspaces, ESLint, Prettier
- **Testing setup:** Jest, Playwright (configured for an `e2e/` folder), and a k6 load-test script (50 concurrent users, p95 under 500 ms target)

## Getting started

Requirements: Node.js 18+, pnpm 9, Docker.

```bash
pnpm install
docker compose up -d              # PostgreSQL, MongoDB, Redis, RabbitMQ
pnpm --filter @recrutai/database db:generate
pnpm --filter @recrutai/database db:push   # create the tables in PostgreSQL
pnpm dev                          # starts the web app and all services with Turborepo
```

## Roadmap

- Replace the placeholder matching score with an LLM-based comparison of CV and job requirements
- Generate interview questions and reports with an LLM instead of the keyword bank
- Write the Jest unit tests and Playwright end-to-end tests the project is already configured for
- Run the k6 load test in CI

## Author

Lamiae El Jabri · [Portfolio](https://lamiae-eljabri.vercel.app) · [LinkedIn](https://www.linkedin.com/in/lamiae-eljabri) · [GitHub](https://github.com/lamii21)
