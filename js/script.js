// Click the portrait to view it larger. The Close button or Esc closes it.
const opener = document.getElementById('photo-open');
const dialog = document.getElementById('photo-dialog');
if (opener && dialog) {
  opener.addEventListener('click', () => dialog.showModal());
}
