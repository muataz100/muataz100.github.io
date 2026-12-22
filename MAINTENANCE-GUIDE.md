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
├── resume.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   ├── rtl.css
│   └── resume.css
├── js/
│   ├── main.js
│   ├── language.js
│   ├── projects.js
│   ├── contact.js
│   └── resume.js
├── data/
│   ├── content-en.json
│   ├── content-ar.json
│   ├── projects.json
│   └── settings.json
├── assets/
│   ├── images/
│   ├── videos/
│   └── cv/
│       ├── Resume-ENG.pdf
│       └── Resume-AR.pdf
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

### 6.1. Current Resume File Implementation

The current Resume Viewer implementation uses the following PDF files:

- `assets/cv/Resume-ENG.pdf`: English CV.
- `assets/cv/Resume-AR.pdf`: Arabic CV.

These are the actual filenames currently referenced by the Resume Viewer page.

The filenames listed under Section 6 above represent the previously documented expected filenames. When maintaining the current implementation, use the actual filenames listed in this subsection unless the project files and all related references are intentionally updated.

### Resume Viewing and Downloading

The website provides separate viewing and downloading actions for both CV versions.

**Viewing links:**

- English CV: `resume.html?lang=en`
- Arabic CV: `resume.html?lang=ar`

Both links open the shared Resume Viewer page, with the requested language passed through the URL query parameter.

**Downloading links:**

The download actions on the homepage point directly to the corresponding PDF files.

Keep viewing and downloading as separate actions:
- View links open the Resume Viewer page.
- Download links download the corresponding PDF document.

When replacing either CV document:
- Preserve the current filename, or update every reference to the file.
- Test both viewing and downloading actions.
- Confirm that the correct language is displayed.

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

### Resume Viewer Styles

The Resume Viewer has its own stylesheet:

`css/resume.css`

This file controls the presentation of the dedicated CV viewing page.

Use it for:
- Resume Viewer layout.
- Header and navigation elements.
- Page title and return button styling.
- Embedded PDF viewing area.
- Responsive styling for smaller screens.

Keep Resume Viewer-specific styles in `resume.css` rather than unnecessarily adding them to the main website stylesheet.

When changing the Resume Viewer design, test both Arabic and English versions and verify the layout on desktop and mobile devices.

## 8. JavaScript Maintenance

- `main.js`: General website initialization, copyright year, and navigation behavior.
- `language.js`: Translation loading, language selection, and LTR/RTL direction handling.
- `projects.js`: Loading and rendering project information from `projects.json`.
- `contact.js`: Loading and rendering contact information from `settings.json`.

Keep each file focused on its assigned responsibility.

When changing JSON structures, review the JavaScript that reads those structures to prevent integration errors.

### Resume Viewer Language Control

The Resume Viewer uses a separate JavaScript file:

`js/resume.js`

This file is responsible for the language behavior of the dedicated Resume Viewer page.

Its responsibilities include:

1. Reading the language parameter from the page URL using `URLSearchParams`.
2. Accepting `ar` or `en` as supported language values.
3. Using English as the default language when the URL parameter is missing or invalid.
4. Selecting the corresponding PDF file:
   - `Resume-ENG.pdf` for English.
   - `Resume-AR.pdf` for Arabic.
5. Updating the page language and text direction:
   - English: `lang="en"` and `dir="ltr"`.
   - Arabic: `lang="ar"` and `dir="rtl"`.
6. Updating the page title.
7. Updating the Resume Viewer heading and return button text.

### Separation of Language Responsibilities

The two language-related JavaScript files have different responsibilities:

| File | Responsibility |
|---|---|
| `js/language.js` | Controls translation and language behavior of the main portfolio website. |
| `js/resume.js` | Controls language selection and PDF display on the dedicated Resume Viewer page. |

Do not merge these responsibilities or assume that modifying the main website language system automatically updates the Resume Viewer.

When modifying either file, test its corresponding page independently.

### Resume Viewer HTML Integration

The dedicated viewing page is:

`resume.html`

It references:
- `css/resume.css` for page styling.
- `js/resume.js` for language selection and PDF loading.

The page contains an embedded PDF viewing area that displays the selected CV document.

When modifying the Resume Viewer HTML:
- Preserve the element IDs expected by `resume.js`.
- Ensure stylesheet and script paths remain correct.
- Keep the PDF viewing element available for the JavaScript file.
- Test both language query parameters after changes.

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

### 11.1. Resume Viewer Testing

Before publishing any changes related to the Resume Viewer, verify the following:

| Test | Expected Result |
|---|---|
| View English CV | Opens the Resume Viewer and displays the English PDF. |
| View Arabic CV | Opens the Resume Viewer and displays the Arabic PDF. |
| Download English CV | Downloads the English PDF directly. |
| Download Arabic CV | Downloads the Arabic PDF directly. |
| Back to Website | Returns to the main portfolio homepage. |
| English page direction | Displays in LTR direction. |
| Arabic page direction | Displays in RTL direction. |
| English page text | Displays the English heading and return button. |
| Arabic page text | Displays the Arabic heading and return button. |
| Invalid or missing language parameter | Defaults to the English version. |

Also verify:
- Both PDF files load successfully.
- The PDF viewing area is visible and usable.
- No JavaScript console errors occur.
- The page works on desktop and mobile.
- All local file references are correct.

Test the following URLs when checking the published website:

- `https://muataz100.github.io/resume.html?lang=en`
- `https://muataz100.github.io/resume.html?lang=ar`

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