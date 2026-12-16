# MUATAZ Website – Maintenance Guide

## 1. Project Overview

This repository contains the personal professional portfolio website for **MUATAZ**.

**Professional Identity:** MUATAZ | Data Analyst

The website presents:
- Professional experience.
- Data analytics skills and expertise.
- Five Power BI portfolio projects.
- Learning journey.
- English and Arabic CV documents.
- Contact information.

The website supports:
- English (LTR).
- Arabic (RTL).
- Responsive layouts for desktop, tablet, and mobile.
- A dark visual identity using charcoal, olive, and subtle gold accents.

## 2. Project Architecture

The project follows a modular architecture that separates content, presentation, and functionality.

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

Keep this structure organized and preserve file paths unless all related references are updated.

## 3. Updating Website Content

Website text and information should be maintained in the appropriate JSON files whenever possible.

- `content-en.json`: English website content.
- `content-ar.json`: Arabic website content.
- `projects.json`: Power BI project information in both languages.
- `settings.json`: Contact details and general website settings.

Keep the English and Arabic content structures consistent.

When adding or modifying content:
- Preserve existing JSON keys unless the related JavaScript and HTML are updated.
- Maintain valid JSON syntax.
- Ensure both language versions contain equivalent information.
- Do not introduce unsupported professional claims or skills.

## 4. Managing Power BI Projects

Project information is maintained in:

`data/projects.json`

The file uses a `projects` array. Each project contains:

- `id`: Unique project identifier.
- `en`: English project content.
- `ar`: Arabic project content.
- `image`: Screenshot image path.
- `video`: Demo video path or supported video reference.

Both language objects contain:
- `title`
- `description`
- `category`

Example:

```json
{
  "id": "example-project",
  "en": {
    "title": "Example Dashboard",
    "description": "English project description.",
    "category": "Financial Analytics"
  },
  "ar": {
    "title": "لوحة معلومات تجريبية",
    "description": "وصف المشروع باللغة العربية.",
    "category": "التحليل المالي"
  },
  "image": "",
  "video": ""
}
```

Important:
- Preserve unique project IDs.
- Provide both English and Arabic content.
- Use genuine project screenshots and demo videos only.
- Do not present placeholder images as completed dashboards.
- Update the corresponding media paths when genuine assets become available.

The five approved portfolio projects are:
1. Accounts Receivable Dashboard.
2. Hospitality Dashboard.
3. Healthcare Dashboard.
4. Construction & Projects Dashboard.
5. Financial Statements Dashboard.

## 5. Managing Images and Videos

Store website images in:

`assets/images/`

Store video-related assets in:

`assets/videos/`

Use genuine, optimized images.

For large MP4 files, use a suitable external video hosting service and embed the video rather than committing large video files directly to GitHub.

Keep media paths consistent with the project data and test all media references after updates.

## 6. Managing CV Documents

Store CV documents in:

`assets/cv/`

Expected filenames:

- `Muataz_Osman_CV_EN.pdf`
- `Muataz_Osman_CV_AR.pdf`

Both documents should support viewing and downloading.

Requirements:
- The Arabic CV must preserve correct RTL layout.
- Text should remain selectable and readable.
- Both documents should be checked after replacement.
- Do not change filenames without updating the references in `index.html`.

## 7. CSS and Design Maintenance

- `style.css`: Main website styles, design tokens, and shared components.
- `responsive.css`: Responsive layouts for different screen sizes.
- `rtl.css`: Arabic-specific direction and layout rules.

Use centralized CSS variables for:
- Colors.
- Typography.
- Spacing.
- Borders and radii.
- Shadows.
- Transitions.

Avoid unnecessary duplication and conflicting CSS rules.

Preserve the charcoal, olive, and subtle gold visual identity.

## 8. JavaScript Maintenance

- `main.js`: General website initialization, copyright year, and navigation behavior.
- `language.js`: Translation loading, language selection, and LTR/RTL direction handling.
- `projects.js`: Loading and rendering project information from `projects.json`.
- `contact.js`: Loading and rendering contact information from `settings.json`.

Keep each file focused on its assigned responsibility.

When changing JSON structures, review the JavaScript that reads those structures to prevent integration errors.

## 9. Approved Skills and Professional Accuracy

The approved skills presented on the website are:

1. Microsoft Power BI – Primary tool for data analysis and dashboard development.
2. Microsoft Excel – Good working knowledge, including automation of recurring data preparation and analysis tasks.
3. ERP Systems – Familiarity with enterprise resource planning systems and accounting environments.

Do not add unsupported skills, qualifications, certifications, or professional claims.

## 10. Language and Accessibility Testing

Verify that:

- English displays correctly in LTR direction.
- Arabic displays correctly in RTL direction.
- Arabic letters connect correctly.
- Phone numbers and email addresses remain readable.
- International dialing codes display in the correct order.
- Navigation and interactive elements work in both languages.
- Keyboard focus is visible.
- Text remains readable on all screen sizes.
- Reduced-motion preferences are respected.

## 11. Testing and Quality Assurance

Before publishing changes, verify:

- All website links work.
- All JSON files contain valid syntax.
- English and Arabic content structures are consistent.
- All five projects display correctly in both languages.
- Contact information is accurate.
- Images and videos load correctly when available.
- Both CV documents open and download correctly.
- No missing files or broken asset paths exist.
- No horizontal overflow occurs on mobile devices.
- The website works on desktop, tablet, and mobile.
- The complete website content remains professionally accurate.

## 12. Hosting and Future Development

The website is intended for personal portfolio hosting through GitHub Pages, subject to GitHub's applicable terms and usage policies.

GitHub Pages provides static website hosting.

Features requiring server-side processing, user accounts, databases, secure authentication, payment processing, or other backend services require suitable infrastructure and additional development.

The modular architecture is designed to make future maintenance and migration to suitable hosting infrastructure easier.

Future expansion must not assume that backend functionality is automatically available through GitHub Pages.

## 13. General Maintenance Principles

1. Keep the project modular and organized.
2. Separate content from design and functionality.
3. Preserve existing file paths unless related references are updated.
4. Maintain consistent English and Arabic content structures.
5. Use genuine project media only.
6. Protect the accuracy of professional information.
7. Test changes before publishing.
8. Document significant architectural changes.
9. Avoid unnecessary dependencies and complexity.
10. Keep the website maintainable and transferable to future developers.

---

**Project:** MUATAZ Personal Portfolio  
**Professional Identity:** MUATAZ | Data Analyst
