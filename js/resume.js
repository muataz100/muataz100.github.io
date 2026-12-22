```javascript
/* ==============================
   RESUME PAGE LANGUAGE CONTROL
================================ */

document.addEventListener("DOMContentLoaded", function () {

    // Read language from URL
    const urlParams = new URLSearchParams(window.location.search);
    let language = urlParams.get("lang");

    // Allow only English or Arabic
    if (language !== "ar" && language !== "en") {
        language = "en";
    }

    // Get page elements
    const resumeFrame = document.getElementById("resume-frame");
    const resumeTitle = document.getElementById("resume-title");
    const backButton = document.getElementById("back-button");

    // Set page language and direction
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    // Set PDF file and interface text
    if (language === "ar") {

        resumeFrame.src = "assets/cv/Resume-AR.pdf";
        resumeTitle.textContent = "السيرة الذاتية المهنية";
        backButton.textContent = "العودة إلى الموقع";
        document.title = "السيرة الذاتية | MUATAZ";

    } else {

        resumeFrame.src = "assets/cv/Resume-ENG.pdf";
        resumeTitle.textContent = "Professional Resume";
        backButton.textContent = "Back to Website";
        document.title = "Professional Resume | MUATAZ";

    }

});
```