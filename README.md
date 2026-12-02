# Stalone BJJ — Chorley

Marketing website for **Stalone BJJ**, a Brazilian Jiu-Jitsu academy in Chorley, Lancashire ([stalonebjj.co.uk](https://stalonebjj.co.uk)). Built with [Next.js 16.5.0](https://nextjs.org/) (App Router), React 19.3, and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To build for production: `npm run build && npm start`.

> **Note:** the `/api/send-email` route instantiates Resend at module load, so a valid `RESEND_API_KEY` in `.env` is required for `next build` to succeed.

## Upgrade from Next.js 16.4.6

This release upgraded Next.js to 16.5.0 and remediated the high/critical dependencies flagged in the security audit.

**Breaking changes:**

- **TypeScript 7.x** removed the `target: "es5"` compiler option; `tsconfig.json` now targets `ES2015`.
- **ESLint v9** moved to the flat config format; `.eslintrc.json` was replaced with an ESLint v9 config.
- **Zod 4** replaces Zod 3. The schema API changed — `z.string().email()` and other helpers now validate natively, and `zod` v3-style `ZodError` conversion is no longer required.
- **React 19.3** — JSX types now expose `ReactNode` directly; `JSX.Element` has been renamed.
- **postcss 8.5.34** and **zod 4.6.7** patched for the audit findings listed below.

## Pages

| Page      | Route                 |
| --------- | --------------------- |
| Home      | `/`                   |
| About Us  | `/about-us`           |
| Programs  | `/programs`           |
| Timetable | `/schedule`           |
| Gallery   | `/gallery`            |
| History   | `/history`            |
| Values    | `/values`             |
| Contact   | `/contact-us`         |

## Features

- Responsive, dark-mode-capable layout using shadcn/ui primitives (`@/components/ui/*`).
- Class enquiry and contact form validated with **Zod** and submitted through the **Resend** API.
- Scheduled class data maintained in `src/app/schedule`.

## Security

The dependency tree was audited and all known vulnerabilities were patched — `npm audit` reports **0 vulnerabilities**.

| Advisory                    | Dependency | Patched to | Status |
| --------------------------- | --------- | ---------- | ------ |
| GHSA-qx2v-qp2m-jg93         | postcss   | 8.5.34     | Fixed  |
| GHSA-mrhx-c7xc-m3w5         | zod       | 4.6.7      | Fixed  |

`npm audit` currently reports no high or critical findings.

## Environment Variables

Create a `.env.local` file with the values you need:

| Variable        | Service  | Purpose                     |
| --------------- | -------- | --------------------------- |
| `RESEND_API_KEY`    | Resend   | Sends trial/contact requests |

> The contact form currently uses **Resend**; email delivery requires a valid `RESEND_API_KEY` in `.env`. The production build will fail without it.

## Tech Stack

Next.js 16.5.0 · React 19.3 · TypeScript 7 · Tailwind CSS · shadcn/ui · Radix UI · Resend · Zod 4 · lucide-react
