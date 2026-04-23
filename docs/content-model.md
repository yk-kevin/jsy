# Content Model

## Entities

### SiteSetting
- brandName
- heroHeadline
- heroSubcopy
- primaryCTA
- secondaryCTA
- snsLinks

### FeatureBlock
- title
- body
- iconKey
- sortOrder

### BoxShowcase
- slug
- title
- summary
- sakeDescription
- foodDescription
- regionalStory
- image
- isFeatured

### VideoRecipeEntry
- slug
- title
- summary
- youtubeUrl
- thumbnail
- pairingNotes
- relatedBoxSlug
- isMembersOnlyPlanned
- publishedAt

### FAQItem
- question
- answer
- category
- sortOrder

### ContactSubmission
- name
- email
- category
- company?
- phone?
- message
- createdAt

### NewsletterSubscriber
- email
- consentVersion
- source
- createdAt

### User
- email
- passwordHash
- displayName?
- createdAt

## MVP note
Use simple DB-backed entities for forms and users first.
Marketing content may start as code-managed mock data, but the structure should remain CMS-friendly.
