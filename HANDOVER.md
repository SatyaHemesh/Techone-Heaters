# Techone Heaters website

This is a static Next.js export. The developer retains ownership. Use Node 24 and npm. Run npm ci, npm run lint, then npm run build. For development run npm run dev. For an offline preview with Python 3, run npm start after building and visit http://127.0.0.1:3000/. On Windows use py -m http.server 3000 --bind 127.0.0.1 --directory out if python3 is unavailable.

## Publishing

Use the existing Vercel project associated with SatyaHemesh/Techone-Heaters, repository root, npm run build, output out. Verify the alias techoneheaters.vercel.app and check the deployment logs. Keep the previous successful deployment available for rollback. If needed restore it in Vercel and revert the source commit via a new commit. For other static hosting publish the contents of out at the domain root with directory indexes and 404.html enabled. Apply equivalent headers to vercel.json at the host.

## Sales and content

- Enquiries open a draft in WhatsApp or the visitor’s email client. Visitors must send it themselves. No database, automatic email or delivery confirmation is provided. Review delivery is disabled unless a Web3Forms key is configured at build time. Test both channels with permission and confirm receipt with sales.
- Sales uses techoneheaters@gmail.com and +91 91777 76501. Update lib/site.js and the phone links in components/layout/Navbar.jsx together.
- Edit data/products.js for the 25 catalogue entries. Keep IDs stable. Place corresponding images under public/images/products. Rebuilding regenerates the downloadable overviews. Verify product ratings and suitability directly with engineering.
- Confirm gallery photos, business details, technical claims and publishing rights with the owner. Testimonials, client logos and ISO badges are withheld pending evidence and permission. Confirm any missing products with the owner before expanding the catalogue.
- Before transfer, test the mobile menu, gallery, light and dark themes, quote drafts, phone links, PDF downloads and the error page. Check hosting plan eligibility, billing and domain renewal. Transfer the repository and Vercel project to owner-controlled accounts together, reconnect Git, verify DNS and HTTPS, test a deployment and remove unneeded developer access. Use separate accounts and MFA. Never send passwords.

## Product illustrations and reviews

The oven uses workshop photographs for both views. The 11 other product illustrations are AI-generated from the supplied technical sheets. Confirm appearance with the manufacturer before relying on them for model identification. Replace public/images/views/<product-id>.webp with the approved image for each product, keeping the same ID. Update the illustration label in components/ui/CinematicLightbox.jsx if switching to real photographs. Keep the separate annotated sheet path in data/products.js. Review submissions are private. See REVIEW-PREVIEW.md.

## Category maintenance

The products page, navigation within the catalogue, quote groups and PDF generator use data/products.js. Assign each ID to one group. The 13 additional illustrations under public/images/catalogue come from pages 6, 7 and 10 of the supplied catalogue. They are separate from the workshop gallery. Confirm Horizontal Ovens and Air Flow Cabinets as separate offerings with the owner. The generic Furnace is an enquiry option only. Confirm product configuration and ratings before quoting.
