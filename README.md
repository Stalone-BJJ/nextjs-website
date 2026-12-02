# Stalone BJJ — Chorley

Marketing website for **Stalone BJJ**, a Brazilian Jiu-Jitsu academy in Chorley, Lancashire ([stalonebjj.co.uk](https://stalonebjj.co.uk)). Built with [Next.js 16.4.6](https://nextjs.org/) (App Router), React 19, and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To build for production: `npm run build && npm start`.

> **Note:** the `/api/send-email` route instantiates Resend at module load, so a valid `RESEND_API_KEY` in `.env` is required for `next build` to succeed.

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

The dependency tree was audited and all known vulnerabilities were patched (`npm audit` reports 0 findings).

## Environment Variables

Create a `.env.local` file with the values you need:

| Variable        | Service  | Purpose                     |
| --------------- | -------- | --------------------------- |
| `RESEND_API_KEY`    | Resend   | Sends trial/contact requests |

> The contact form currently uses **Resend**; email delivery requires a valid `RESEND_API_KEY` in `.env`. The production build will fail without it.

## Tech Stack

Next.js 16.4.6 · React 19 · TypeScript · Tailwind CSS · shadcn/ui · Radix UI · Resend · Zod · lucide-react
