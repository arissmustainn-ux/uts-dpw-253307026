// ─── TOAST NOTIFICATION ───────────────────────────────────────────
let toastTimeout = null;

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;

  // Clear any running timeout
  if (toastTimeout) {
    clearTimeout(toastTimeout);
    toast.classList.remove('show', 'toast-success', 'toast-error');
  }

  // Set icon & type
  const icon = type === 'success' ? '✓' : '✕';
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
  toast.className = `toast-${type}`;

  // Force reflow then show
  void toast.offsetWidth;
  toast.classList.add('show');

  // Auto hide after 3 seconds with fade-out
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ─── FORM VALIDATION ──────────────────────────────────────────────
function handleFormSubmit() {
  const namaInput  = document.getElementById('nama');
  const nikInput   = document.getElementById('nik');
  const jalurInput = document.getElementById('jalur');

  const nama  = namaInput  ? namaInput.value.trim()  : '';
  const nik   = nikInput   ? nikInput.value.trim()   : '';
  const jalur = jalurInput ? jalurInput.value        : '';

  // Check for empty fields
  if (!nama) {
    showToast('Nama Lengkap wajib diisi!', 'error');
    namaInput && namaInput.focus();
    return;
  }

  if (!nik) {
    showToast('Nomor Induk Kependudukan (NIK) wajib diisi!', 'error');
    nikInput && nikInput.focus();
    return;
  }

  // NIK: must be exactly 16 numeric digits
  const nikClean = nik.replace(/\s/g, '');
  if (!/^\d{16}$/.test(nikClean)) {
    showToast('NIK harus berupa 16 digit angka!', 'error');
    nikInput && nikInput.focus();
    return;
  }

  if (!jalur || jalur === '') {
    showToast('Jalur Pendaftaran wajib dipilih!', 'error');
    jalurInput && jalurInput.focus();
    return;
  }

  // ── All valid ──
  showToast('Pendaftaran berhasil dikirim! Selamat bergabung.', 'success');

  // Reset form
  setTimeout(() => {
    if (namaInput)  namaInput.value  = '';
    if (nikInput)   nikInput.value   = '';
    if (jalurInput) jalurInput.value = '';
  }, 600);
}

// ─── NAV ACTIVE STATE ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('nav a');
  const current = window.location.pathname.split('/').pop() || 'index.html';

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) {
      link.classList.add('active');
    }
  });
});
