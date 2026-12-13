# Product specification — MVP

## Target customer
A Zimbabwean small business that receives repeated WhatsApp questions and cannot always reply quickly. Initial segments to interview: boutiques, salons, restaurants, and small retailers.

## Core user journey
1. Business owner signs up.
2. Owner creates a business profile and adds approved FAQs, hours, location, service/product details, and escalation contact.
3. Owner previews sample conversations in a test chat.
4. Owner explicitly connects an approved WhatsApp Business provider.
5. Incoming message is associated with the correct business workspace.
6. Assistant answers only from that workspace's approved information.
7. If information is missing, the assistant asks a clarifying question or hands off to a person.
8. Owner can pause automation and review conversation history.

## MVP requirements
- Authentication and tenant-scoped data access.
- Business profile and editable FAQ/knowledge records.
- Test chat before connecting a live number.
- AI response endpoint with strict instructions not to invent business facts.
- WhatsApp provider interface, with webhook signature verification and replay protection.
- Human handoff and pause switch.
- Usage metering and configurable limits.
- Error logging without exposing secrets or unnecessary personal data.
- Basic privacy notice and customer consent guidance.

## Explicitly out of scope for MVP
- Autonomous refunds, transfers, payments, or financial decisions.
- Bulk unsolicited messaging or cold outreach automation.
- Voice calls, complex CRM, inventory integrations, and multiple channels.
- Unlimited replies at a flat low price.
- AI claiming a human has approved an order or payment.

## Commercial validation
Before promising a price, interview at least five business owners and ask:
- How many WhatsApp enquiries do you receive in a typical day?
- Which questions repeat most often?
- What happens when you cannot reply?
- Would an assistant that answers only approved FAQs be useful?
- What monthly amount would be reasonable after seeing a working demo?

A proposed introductory price of $5/month is a hypothesis, not a confirmed sustainable price. It must be tested against provider, model, hosting, and support costs.

## Acceptance criteria for the first pilot
- A business owner has reviewed and approved the knowledge base.
- Test conversations produce correct answers or a clear human handoff.
- Live messages are processed only for the connected pilot number.
- Owner can pause automation immediately.
- Provider and model costs are measured before charging.
- Customer has agreed to the pilot and understands its limits.
