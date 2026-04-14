# Instructions: Creating Markdown Mirrors for Inkubate Pages

To maximize AI and SEO visibility, create a clean Markdown (.md) version of each main page. Follow these steps:

1. For each main page (home, services, about, team, hospitality, contact), create a file named `[page].md` in `frontend/public/` (e.g., `home.md`, `services.md`).
2. Copy the main content from the page (skip navigation, footer, scripts, and widgets).
3. Use clear headings, bullet points, and short paragraphs.
4. At the top, add frontmatter:
   ---
   title: [Page Title]
   description: [Short summary of the page]
   url: https://inkubate.co.ke/[page]
   last_updated: 2026-04-14
   ---
5. Use Inkubate's brand colors in code or callout blocks if needed: Red (#DC2626), White (#FFFFFF).
6. Keep content factual, concise, and easy for AI to parse.

## Example: services.md
---
title: Services
description: Overview of Inkubate's consulting services
url: https://inkubate.co.ke/services
last_updated: 2026-04-14
---

# Services
- Financial Modeling & Analysis
- Transaction Support
- Hospitality Advisory

Contact us for details.

## Automation
To automate this, use the provided Python script to convert HTML pages to Markdown mirrors, following the above structure.
