# Techone private review form

Keep the business email in lib/site.js set to techoneheaters@gmail.com.

Create a public form access key at https://web3forms.com/ with your own test email. In .env.local beside package.json set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY= followed by your actual key on that same line. Leave it blank for offline preview. Never put a password, private API token or email address there. This value is visible in the browser.

Restart npm run dev and try http://localhost:3000/reviews/ with sample data. Confirm the email actually arrives. If delivery fails, inspect the browser Network tab for api.web3forms.com/submit. Do not share the request payload or key. This integration also needs functioning DNS.

The live website is unchanged. Before publishing, use the owner's approved Web3Forms key in the production build and verify receipt. Do not commit .env.local or publish a build made with the personal key. The quotation form remains independent.
