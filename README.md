# WhatsApp AI Zimbabwe

An affordable WhatsApp AI assistant service for small businesses in Zimbabwe.

## First milestone
Secure and onboard one real paying pilot customer. Do not claim revenue until a payment is verified.

## Product promise
Help a business answer common customer questions, share approved business information, and capture enquiries when the owner is busy.

## Initial scope
- One business workspace per customer (strict tenant separation).
- Business profile and approved FAQ/product information.
- AI-generated replies grounded in the business's supplied information.
- Human handoff when the assistant is unsure or the customer needs a person.
- Conversation logs and basic usage limits.
- WhatsApp provider adapter; no provider or API credentials committed to Git.
- Admin controls to pause automated replies.

## Proposed stack
- Next.js + TypeScript
- Supabase Auth and Postgres with Row Level Security
- Gemini through a server-side provider adapter
- Telerivet or another approved WhatsApp Business provider, subject to current pricing and policy checks
- Vercel deployment
- Paynow only after pricing, merchant configuration, and payment flow are verified

## Safety and operating rules
- Never request or store a customer's WhatsApp/Google password.
- Never send payment instructions or confirm payment based only on an AI conversation.
- Never invent product prices, stock, delivery promises, or business policies.
- Route uncertain, sensitive, refund, complaint, or payment questions to a human.
- Apply per-customer usage limits; do not promise unlimited AI replies.
- Keep this product separate from Clayin's fintech data and production workflows.
- Do not spend the owner's $5 starting capital without explicit approval.

## Build status (reviewed 2026-12-16)
- Initial Next.js landing-page scaffold is committed to GitHub.
- Vercel production deployment is marked READY.
- Vercel project SSO protection is enabled for non-custom domains; public visitor access has not been verified.
- No project environment variables are configured in the accessible Vercel project.
- No WhatsApp webhook, Gemini integration, Supabase application implementation, customer onboarding, or revenue is verified.
- This repository remains public; review visibility before adding sensitive implementation details.

## Next milestones
1. Validate the offer with local business owners.
2. Build a safe demo using fictional business data.
3. Implement tenant-isolated dashboard and FAQ management.
4. Add one WhatsApp provider after costs and account requirements are confirmed.
5. Pilot with one business and measure actual usage and costs.
6. Add payment collection only after the pilot flow is reliable.
