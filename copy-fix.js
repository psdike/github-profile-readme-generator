function copyMarkdownSafely() {
  navigator.clipboard.writeText(markdown);
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1600);
}

document.getElementById('copy').onclick = copyMarkdownSafely;
document.getElementById('copyMain').onclick = copyMarkdownSafely;
