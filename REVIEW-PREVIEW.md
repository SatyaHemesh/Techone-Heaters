# Quote and review delivery

Set the following public Web3Forms keys in Vercel Production and redeploy. Verify that the owner controls the destination inbox for each key before enabling it.

- NEXT_PUBLIC_QUOTE_WEB3FORMS_ACCESS_KEY enables direct quotation requests.
- NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY enables direct private reviews.

The keys are independent. Use only business keys in production. Keep test keys in .env.local and never publish a local test build. Public form keys appear in the browser. Never use passwords or private tokens here.

Without a key, customers must send drafts from their email app or, for quotes, WhatsApp. An accepted submission confirms service acceptance only. With permission, check actual inbox receipt for both forms. The hidden field and duplicate submission guard provide basic spam protection only.
