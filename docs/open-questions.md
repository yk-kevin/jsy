# Open Questions

Track unresolved product decisions here instead of silently baking assumptions into code.

## Current
### Product Scope
1. What exact My Page contents should appear in the initial launch beyond account basics?
2. Should the public site include any age-gate or alcohol-related notice beyond standard legal/footer messaging?
3. What exact registration fields should be displayed as optional in MVP, and which ones should be stored for later CRM sync?

### Content And Experience
4. Which generated or open-source placeholder assets are safe to use in the initial proposal build, and what replacement priority should be assumed?
5. What exact YouTube URLs, sample recipe themes, and regional stories should be featured first once client materials arrive?
6. What legal copy, privacy text, and terms text are available, and what must remain placeholder?
7. What homepage hero message and CTA wording should be treated as launch-ready copy, and which parts remain provisional?
8. How many simultaneous featured boxes should Home Settings eventually support beyond the current single featured-box model?
9. Should public QR codes always resolve to the site-owned video detail page first, or may some campaigns link directly to YouTube?

### Lead Capture And Operations
10. What inquiry categories should be available at launch: service usage, media, partnership, corporate gifting, other?
11. Where should inquiry notifications be sent in MVP, and who owns response handling?
12. Which CRM should later synchronization target, and what fields or event triggers will it require?
13. What exact consent text, unsubscribe policy, and double opt-in email wording should be used for Benchmark Email integration?
14. Is a token-protected internal ops screen sufficient for launch, or does the client require a stricter staff access method before go-live?
15. Which CSV columns are mandatory for inquiry, newsletter, and member export handoff in MVP operations?
16. Which internal users will actually operate the CMS, and do they need a stronger login method before production?

### Delivery Planning
17. What launch target date should the implementation schedule optimize for?
18. Which generated sections should be replaced first if the client provides partial materials during build?
19. What official SNS / YouTube / LINE account URLs should replace the temporary outbound links?
20. What exact alcohol sales notice, license display, and age-confirmation policy should be used for launch?
21. Which monthly theme, brewery, region, and recipe should be used as the first real public feature?
22. Which CMS-managed records should be created first when client materials arrive: homepage hero, featured box, featured video, or news?
23. Which database endpoint should the Kubernetes test deployment use, and what network or security-group rule is required so pods in `wukongim` can reach it?
24. When should `giftbox-test.dr-coffee.com` be created in DNS and pointed to the ingress load balancer IP `47.99.72.52` so HTTPS can be enabled?
