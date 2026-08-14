# Aura Kids Dance & Performing Arts Academy HTML Template

A commercial-grade, premium, responsive HTML5 static template built for child dance academies, performing arts schools, youth music theaters, and extracurricular educational institutions.

## Key Features

1. **Rich Aesthetics & Artistic Vibe**: A polished theme balancing youth-friendliness with adult parent trust. Fits classical ballet, contemporary dance, hip-hop, vocal music, and theater drama schools.
2. **Light & Dark Theme Toggle**: Cross-page state preservation using `localStorage` and automatic system preference checks.
3. **Interactive Parent Portal & Dashboard (login.html)**:
   - **Student Profile Selectors**: Toggle between profiles for Emily (Age 8) and Leo (Age 11).
   - **Attendance Tracker**: Rendered via custom interactive calendar grids indicating present/absent classes.
   - **Performance Trends**: Theme-aware responsive SVG area vector charts showing attendance progress.
   - **Fee Ledger & Payments**: Ledger showing tuition status and a payment form modal.
   - **Referral Code Copy**: Interactive code copy widget with statistics counters.
4. **Interactive Program Detail Page (program-details.html)**:
   - Dynamic parameters support (`?type=ballet`, `?type=western`, `?type=hiphop`, `?type=contemporary`, `?type=drama`).
   - Dynamic curriculums accordion syllabus sheets.
   - **Sibling Discount & Plan Calculator**: Real-time total calculation based on tuition plans and sibling counts.
5. **Stage Showcase & Photo Gallery (performances.html)**:
   - Masonry layout supporting filterable tags (Dance, Music, Drama, Events).
   - Custom lightbox overlay for image previews with Esc key support.
6. **Smooth Motion & Transitions**:
   - Polished section entrances (staggered cards, image clip-path reveals, timeline expansions) controlled by GSAP ScrollTrigger.
   - Accessible keyboard focus states and screen-reader skip links.

## Tech Stack
- HTML5 semantic markup.
- CSS3 custom variables system.
- Bootstrap 5.3.3 (layout grid & utilities only).
- Vanilla JavaScript.
- GSAP 3.12.5 (animation timelines & scrolltriggers).

## File Structure

```text
/Kids_Dance_Performing_Arts_Academy/
│
├── index.html                   # Cinematic homepage
├── home-2.html                  # Academy & timeline homepage
├── programs.html                # Category list & directories
├── program-details.html         # Curriculum details & billing calculator
├── music.html                   # Music vocals & instruments deep-dive
├── instructors.html             # Faculty directory list
├── instructor-details.html      # Instructor bio & lesson plan
├── performances.html            # Stage productions & gallery lightbox
├── blog.html                    # Parent resources and news blog
├── blog-details.html            # Article content & comments board
├── contact.html                 # Location, contact form & FAQ accordion
├── login.html                   # Parent Portal & Dashboard
├── signup.html                  # Booking a free trial class form
├── 404.html                     # 404 Error page with interactive dance guide
│
├── assets/
│   ├── css/
│   │   ├── bootstrap.min.css    # Bootstrap core CSS
│   │   ├── style.css            # Light theme styling
│   │   ├── dark.css             # Dark theme overrides
│   │   └── animations.css       # Keyframes & floating animations
│   │
│   ├── js/
│   │   ├── main.js              # General interactions & calculations
│   │   ├── theme-toggle.js      # Light/Dark mode state
│   │   ├── parent-dashboard.js  # Dashboard student data
│   │   ├── attendance.js        # Attendance rendering & SVG trends
│   │   └── animations.js        # GSAP triggers
│   │
│   └── images/                  # Structured local Unsplash assets
│       ├── hero/
│       ├── dance/
│       ├── drama/
│       ├── music/
│       ├── performances/
│       ├── instructors/
│       ├── students/
│       ├── gallery/
│       └── blog/
│
└── README.md
```

## Setup & Running Locally
Since the template is built entirely using vanilla HTML/CSS/JS, it runs directly in modern web browsers without any build compilation required:
1. Double-click `index.html` to open it in Chrome, Firefox, Edge, or Safari.
2. Alternatively, serve using a static web server (such as VS Code's "Live Server" extension, Python's `http.server`, or Node's `serve` package).
