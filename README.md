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

## Contact form

Set these server-only variables in `.env.local` for local email delivery and
in the hosting environment for deployment. The site builds with these variables
unset. The contact API returns HTTP 503 when its delivery configuration is missing
or a configured address is invalid.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key with sending access. |
| `CONTACT_FROM_EMAIL` | Bare sender address on a domain verified in Resend. The app adds the Portfolio display name. |
| `CONTACT_TO_EMAIL` | Bare address of the inbox that receives contact messages. |

Add and verify the sender domain in Resend, publish the DNS records it
provides, and create a sending API key for that domain. Confirm inbox
delivery in the deployment environment before relying on the form.
[Resend domain setup](https://resend.com/docs/dashboard/domains/introduction) ·
[Resend API keys](https://resend.com/docs/dashboard/api-keys/introduction)

`POST /api/contact` accepts UTF-8 JSON with a 64 KiB body limit. A filled
honeypot receives the normal success response without sending email. With
JavaScript disabled, the page directs visitors to the email link. A native form
submission uses POST, so values stay out of the URL.

The honeypot catches basic automated submissions. There is no rate limiter or
server-side deduplication. For a Vercel deployment, a host-managed rule scoped
to `POST /api/contact` can rate-limit by source and return HTTP 429. Vercel's
counters are per region. An in-memory limiter inside the application would
only cover one running instance. [Vercel WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)

Run `yarn test` to verify the route with mocked delivery.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
