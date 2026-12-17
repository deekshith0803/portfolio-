export interface BlogSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly code?: string;
}

export interface BlogPost {
  readonly slug: string;
  readonly title: string;
  readonly date: string;
  readonly readTime: string;
  readonly summary: string;
  readonly tags: readonly string[];
  readonly sections: readonly BlogSection[];
}

export const blogPosts: readonly BlogPost[] = [
  {
    slug: "deploying-mern-typescript-aws-ec2-docker",
    title: "Deploying a MERN + TypeScript App on AWS EC2 with Docker",
    date: "Dec 2026",
    readTime: "4 min read",
    summary:
      "A concise walkthrough covering multi-stage TypeScript Dockerfiles, containerizing client and server services, and configuring AWS EC2 security groups.",
    tags: ["Docker", "AWS EC2", "TypeScript", "MERN"],
    sections: [
      {
        heading: "1. Multi-Stage Dockerfile for TypeScript Backends",
        paragraphs: [
          "When shipping an Express + TypeScript API, keeping TypeScript compiler dependencies out of the final runtime image cuts image size significantly. A two-stage Dockerfile builds `dist/` in the builder stage and copies only production dependencies plus compiled JavaScript into the final Alpine container.",
        ],
        code: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
EXPOSE 5000
CMD ["node", "dist/index.js"]`,
      },
      {
        heading: "2. Separating Client and Server Containers",
        paragraphs: [
          "Keeping the React/Vite frontend and Node.js backend in separate containers makes logs, restarts, and environment variables clean to manage. Serve the compiled static frontend via Nginx and proxy `/api` requests internally to the backend container port.",
        ],
      },
      {
        heading: "3. EC2 Security Groups & Environment Hygiene",
        paragraphs: [
          "On AWS EC2, lock down inbound security group rules to only the ports your app needs: `22` (SSH restricted to your IP), `80` (HTTP), and `443` (HTTPS). Keep database connection strings and JWT secrets inside an `.env` file on the server rather than baking them into Docker images.",
        ],
      },
    ],
  },
  {
    slug: "understanding-postgresql-schemas-and-indexing",
    title: "Understanding PostgreSQL Schemas and Indexing",
    date: "Dec 2026",
    readTime: "3 min read",
    summary:
      "Practical notes on organizing relational tables cleanly with PostgreSQL schemas and speeding up filtered queries with targeted indexes.",
    tags: ["PostgreSQL", "SQL", "Database"],
    sections: [
      {
        heading: "1. Organizing Tables with Schemas",
        paragraphs: [
          "Instead of placing every table inside the default `public` schema, PostgreSQL schemas let you group tables logically by domain—such as `auth`, `billing`, or `courses`—without spinning up separate databases.",
          "This keeps table permissions cleaner and prevents naming collisions as an application grows.",
        ],
        code: `CREATE SCHEMA IF NOT EXISTS app;

CREATE TABLE app.users (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);`,
      },
      {
        heading: "2. Keeping Queries Fast with Indexes",
        paragraphs: [
          "Without an index, PostgreSQL performs a sequential scan across every row when filtering with `WHERE` or joining tables. Adding a B-tree index on frequently queried foreign keys and lookup columns dramatically reduces query latency.",
        ],
        code: `CREATE INDEX idx_tasks_user_status
ON app.tasks (user_id, status);`,
      },
      {
        heading: "3. Verifying with EXPLAIN ANALYZE",
        paragraphs: [
          "Always verify index usage with `EXPLAIN ANALYZE` rather than guessing. Indexes speed up reads, but every extra index adds slight overhead on `INSERT` and `UPDATE`, so index columns that actually appear in filters and joins.",
        ],
      },
    ],
  },
  {
    slug: "role-based-auth-jwt-cookies-nodejs",
    title: "Building Role-Based Auth with JWT Cookies in Node.js",
    date: "Dec 2026",
    readTime: "4 min read",
    summary:
      "How to protect Express routes for students, lecturers, and admins using HTTP-only JWT cookies and clean role-checking middleware.",
    tags: ["Node.js", "Express", "JWT", "Auth"],
    sections: [
      {
        heading: "1. Storing Tokens in HTTP-Only Cookies",
        paragraphs: [
          "In full-stack apps like LearnHub, storing JWTs in `httpOnly` cookies prevents client-side JavaScript from reading the token directly, reducing XSS token-theft exposure compared to `localStorage`.",
        ],
        code: `res.cookie("token", signedJwt, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
});`,
      },
      {
        heading: "2. Auth Verification + Role Guard Middleware",
        paragraphs: [
          "Split authentication (who are you?) from authorization (what are you allowed to do?). A first middleware verifies the JWT and attaches `req.user`, while a lightweight `requireRole(...roles)` middleware guards endpoints for `student`, `lecturer`, and `admin` roles.",
        ],
        code: `export function requireRole(...allowedRoles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    return next();
  };
}`,
      },
      {
        heading: "3. Keeping Route Definitions Readable",
        paragraphs: [
          "Chaining `router.post('/courses', authenticate, requireRole('lecturer', 'admin'), createCourse)` keeps access rules declarative and easy to audit right where routes are defined.",
        ],
      },
    ],
  },
];
