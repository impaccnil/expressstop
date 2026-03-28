# Express Stop Website
**Baxley, Georgia | 31 Douglas Drive | 912-705-0263**

## File Structure

```
expressstop/
├── index.html          ← Redirects to home.html (root landing)
├── home.html           ← Home page
├── services.html       ← Services & Pricing
├── repairs.html        ← Repair Request / Free Quote
├── phones.html         ← Phones & Accessories
├── plans.html          ← Mobile Plans / Refills
├── about.html          ← About Us
├── contact.html        ← Contact
├── css/
│   └── style.css       ← Shared global stylesheet
├── js/
│   └── main.js         ← Shared JavaScript
└── images/             ← (Create this folder, add your photos)
    ├── store.jpg        ← Hero section store photo
    ├── team.jpg         ← About page team photo
    └── ...
```

## URL Structure (after hosting)
- `www.expressstop.com/` → redirects to /home
- `www.expressstop.com/home`
- `www.expressstop.com/services`
- `www.expressstop.com/repairs`
- `www.expressstop.com/phones`
- `www.expressstop.com/plans`
- `www.expressstop.com/about`
- `www.expressstop.com/contact`

## Customization Checklist

### Must Update Before Launch:
- [ ] Replace all `<!-- REPLACE -->` comments with real photos
- [ ] Google Maps embed on contact.html (search "Google Maps embed" for instructions)
- [ ] Social media links in footer (Facebook, Instagram, Google Business)
- [ ] Wire up forms: add `action="https://formspree.io/f/YOUR_ID"` to form tags (free at formspree.io)

### Already Set:
- ✅ Primary phone: 912-705-0263 (on all CTAs, nav, FAB)
- ✅ Secondary phone: 912-500-9623 (footer only)
- ✅ Address: 31 Douglas Drive, Baxley, GA 31513
- ✅ Hours: Mon–Sat 8AM–10PM, Sunday Closed
- ✅ All 7 pages with unique URLs
- ✅ Sticky navbar, mobile menu, floating call button
- ✅ Scroll reveal animations, testimonial carousel
- ✅ Fully responsive (mobile-first)
- ✅ SEO meta tags on all pages

## Deployment Options

### Option 1: Netlify (Free, Easiest)
1. Go to netlify.com, create free account
2. Drag the entire `expressstop/` folder onto the deploy zone
3. Set custom domain: www.expressstop.com

### Option 2: Squarespace / Wix / GoDaddy
- Note: These platforms use their own builders
- This HTML site is best hosted on Netlify, GitHub Pages, or traditional web hosting

### Option 3: Traditional Web Host (GoDaddy, Bluehost, SiteGround)
1. Upload all files via FTP or File Manager
2. Place in the public_html folder
3. index.html at root will auto-redirect to home.html

### Option 4: GitHub Pages (Free)
1. Create GitHub repository
2. Upload all files
3. Go to Settings → Pages → Enable
4. Connect custom domain

## Adding Real Photos
Search for these `<!-- REPLACE -->` comments in the HTML files:
- `home.html` — hero image slot, store photo
- `about.html` — store/team photo
- `services.html` — no image slots (table-based)
- `phones.html` — product card images
- `contact.html` — Google Maps embed

## Form Setup (Formspree)
1. Go to formspree.io, create free account
2. Create a new form, get your form ID
3. In repairs.html, find the form and add: `method="POST" action="https://formspree.io/f/YOUR_FORM_ID"`
4. Repeat for contact.html
