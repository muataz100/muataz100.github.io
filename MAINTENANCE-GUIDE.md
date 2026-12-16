# MUATAZ Website – Maintenance Guide

## 1. Project Overview

This repository contains the personal professional portfolio website for MUATAZ.

**Professional Title:** Data Analyst

The website is designed to present professional experience, data analytics skills, Power BI projects, learning journey, CV documents, and contact information.

The website supports:
- English (LTR)
- Arabic (RTL)
- Responsive layouts for desktop, tablet, and mobile devices.
- A dark visual identity using charcoal, olive, and subtle gold accents.

## 2. Project Architecture

The project follows a modular structure to keep content, presentation, and functionality separate.

```text
/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── rtl.css
├── js/
│   ├── main.js
│   ├── language.js
│   ├── projects.js
│   └── contact.js
├── data/
│   ├── content-en.json
│   ├── content-ar.json
│   ├── projects.json
│   └── settings.json
├── assets/
│   ├── images/
│   ├── videos/
│   └── cv/
└── MAINTENANCE-GUIDE.md
```

## 3. Updating Website Content

Website text and information should be maintained in the appropriate JSON files whenever possible.

- `content-en.json`: English website content.
- `content-ar.json`: Arabic website content.
- `projects.json`: Power BI project information.
- `settings.json`: Contact details and general settings.

Keep the structure of the English and Arabic content files consistent.

Ensure JSON syntax remains valid after every edit.

## 4. Managing Power BI Projects

Project information is maintained in:

`data/projects.json`

Each project may include:
- Project ID
- Project title
- Description
- Category
- Screenshot image path
- Demo video path

Use genuine project screenshots and demo videos only.

Do not use placeholder images as representations of completed dashboards.

## 5. Managing Images and Videos

Store website images in:

`assets/images/`

Store video-related assets in:

`assets/videos/`

For large MP4 videos, use a suitable external video hosting service and embed the video in the website rather than committing large video files directly to GitHub.

Keep image sizes optimized for website performance.

## 6. Managing CV Documents

Store the two CV versions in:

`assets/cv/`

Expected filenames:

- `Muataz_Osman_CV_EN.pdf`
- `Muataz_Osman_CV_AR.pdf`

Both documents should support viewing and downloading.

The Arabic version must preserve correct RTL layout and readable Arabic text.

## 7. CSS and Design Maintenance

- `style.css`: Main website styles and shared design rules.
- `responsive.css`: Responsive behavior across screen sizes.
- `rtl.css`: Arabic-specific direction and layout rules.

Use centralized CSS variables for colors, typography, spacing, borders, and visual effects.

Avoid unnecessary duplication of CSS rules.

## 8. JavaScript Maintenance

- `main.js`: Main website behavior and navigation.
- `language.js`: Language selection and direction handling.
- `projects.js`: Project data loading and display.
- `contact.js`: Contact information handling.

Keep JavaScript modules focused on their specific responsibilities.

## 9. Language and Accessibility Testing

After changes, verify:

- English displays correctly in LTR direction.
- Arabic displays correctly in RTL direction.
- Arabic letters connect correctly.
- Numbers, phone numbers, and international dialing codes display correctly.
- Navigation and interactive elements work in both languages.
- Text remains readable on all screen sizes.

## 10. Testing and Quality Assurance

Before publishing changes, verify:

- All website links work.
- JSON files load correctly.
- Images and videos display correctly.
- Both CV documents open and download correctly.
- No missing files or broken asset paths exist.
- The website works on desktop, tablet, and mobile.

## 11. Hosting and Future Development

The website currently uses GitHub Pages for personal portfolio hosting.

GitHub Pages is a static hosting service. Features requiring server-side processing, user accounts, databases, secure authentication, or payment processing require suitable backend infrastructure and additional development.

The modular architecture is intended to make future maintenance and migration to suitable hosting infrastructure easier.

## 12. General Maintenance Principles

1. Keep the project modular and organized.
2. Separate content from design and functionality.
3. Preserve existing file paths unless related references are updated.
4. Maintain consistent English and Arabic content structures.
5. Test changes before publishing.
6. Document significant architectural changes.
7. Avoid unnecessary dependencies and complexity.

**Project:** MUATAZ Personal Portfolio  
**Professional Identity:** MUATAZ | Data Analyst
