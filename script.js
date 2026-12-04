// ==============================
// LANGUAGE SYSTEM
// ==============================

function changeLanguage(language) {

    // Change all translated elements
    const elements = document.querySelectorAll('[data-en]');

    elements.forEach(element => {
        element.textContent = element.getAttribute(`data-${language}`);
    });

    // Update active language button
    document.getElementById('lang-en').classList.toggle(
        'active', language === 'en'
    );

    document.getElementById('lang-de').classList.toggle(
        'active', language === 'de'
    );

    // Update HTML language
    document.documentElement.lang = language;

    // Save language preference
    localStorage.setItem('preferredLanguage', language);
}

// Load saved language
document.addEventListener('DOMContentLoaded', () => {

    const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';

    changeLanguage(savedLanguage);

});
document.addEventListener('DOMContentLoaded', () => {
    const tmsVideo = document.getElementById('tms-main-video');

    if (tmsVideo) {
        tmsVideo.playbackRate = 4;

        tmsVideo.addEventListener('loadedmetadata', () => {
            tmsVideo.playbackRate = 4;
        });
    }
});