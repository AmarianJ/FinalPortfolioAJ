// --- 1. Photo Modal Code (Your original code) ---
// Click the portrait to view it larger. The Close button or Esc closes it.
const opener = document.getElementById('photo-open');
const dialog = document.getElementById('photo-dialog');
if (opener && dialog) {
  opener.addEventListener('click', () => dialog.showModal());
}

// --- 2. Dark Mode Toggle Code (New code) ---
const themeToggleBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

// Check if the user previously chose dark mode
if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggleBtn.textContent = '☀️ Light Mode';
}

// Listen for clicks on the button
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        // Update button text and save preference
        if (document.body.classList.contains('dark-mode')) {
            themeToggleBtn.textContent = '☀️ Light Mode';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggleBtn.textContent = '🌙 Dark Mode';
            localStorage.setItem('theme', 'light');
        }
    });
}
