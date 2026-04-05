/* ===========================
   BLADEHAUS — JS
   =========================== */

// ── NAVBAR SCROLL ──
const mainNav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    mainNav.classList.add('scrolled');
  } else {
    mainNav.classList.remove('scrolled');
  }
});

// ── SMOOTH SCROLL for nav links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      // Close mobile menu
      const toggler = document.querySelector('.navbar-toggler');
      const collapse = document.getElementById('navMenu');
      if (collapse.classList.contains('show')) {
        toggler.click();
      }
    }
  });
});

// ── SCROLL REVEAL ──
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children inside sections
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, delay * 150);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach((el, i) => {
  // Assign stagger delay based on sibling index
  const siblings = el.parentElement.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  siblings.forEach((sib, idx) => {
    sib.dataset.delay = idx;
  });
  revealObserver.observe(el);
});

// ── BOOKING FORM → WHATSAPP ──
function submitBooking() {
  const nama = document.getElementById('bookNama').value.trim();
  const wa = document.getElementById('bookWA').value.trim();
  const alamat = document.getElementById('bookAlamat').value.trim();
  const layanan = document.getElementById('bookLayanan').value;
  const tanggal = document.getElementById('bookTanggal').value;
  const jam = document.getElementById('bookJam').value;

  // Validation
  if (!nama || !wa || !layanan || !tanggal || !jam) {
    showToast('Mohon lengkapi semua field yang wajib diisi (*)', 'error');
    return;
  }
  if (!/^[0-9]{9,15}$/.test(wa.replace(/[\s\-+]/g, ''))) {
    showToast('Nomor WhatsApp tidak valid', 'error');
    return;
  }

  // Format tanggal dengan nama hari
  const tgl = new Date(tanggal);
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const tanggalFormatted = `${days[tgl.getDay()]} ${tgl.getDate()} ${months[tgl.getMonth()]} ${tgl.getFullYear()}`;

  const pesan =
`Halo Brand anda 👋

Saya ingin melakukan booking untuk:

*Nama:* ${nama}
*No. WhatsApp:* ${wa}${alamat ? '\n*Alamat:* ' + alamat : ''}
*Layanan:* ${layanan}
*Tanggal:* ${tanggalFormatted}
*Jam:* ${jam} WIB

Mohon konfirmasi atas ketersediannya. Terima kasih! 🙏`;

  const encoded = encodeURIComponent(pesan);
  const waNumber = '6285797252195'; // Ganti dengan nomor WA aktif

  window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  showToast('Mengalihkan ke WhatsApp...', 'success');
}

// ── TOAST NOTIFICATION ──
function showToast(message, type = 'success') {
  // Remove existing toast
  const existing = document.querySelector('.bh-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `bh-toast bh-toast--${type}`;
  toast.innerHTML = `<i class="bi bi-${type === 'success' ? 'check-circle-fill' : 'exclamation-circle-fill'}"></i> ${message}`;
  
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    padding: 14px 24px;
    background: ${type === 'success' ? '#d4191e' : '#333'};
    color: white;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 0.95rem;
    letter-spacing: 1px;
    z-index: 9999;
    display: flex;
    align-items: center;
    gap: 10px;
    transform: translateY(20px);
    opacity: 0;
    transition: all 0.3s ease;
    border-left: 3px solid ${type === 'success' ? '#fff' : '#d4191e'};
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });

  setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ── HERO IMAGE SLIDES ──
const heroImages = [
  './Assets/image/hero/hero1.jpg',
  './Assets/image/hero/hero2.jpg',
  './Assets/image/hero/hero3.jpg',
];
let currentHero = 0;
const heroSection = document.querySelector('.hero-section');

function changeHero(dir) {
  currentHero = (currentHero + dir + heroImages.length) % heroImages.length;
  heroSection.style.transition = 'background-image 0.8s ease';
  heroSection.style.backgroundImage = `url('${heroImages[currentHero]}')`;
}



// Auto-rotate hero
setInterval(() => changeHero(1), 6000);

// ── ACTIVE NAV LINK on scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active-link');
  });
});

// Add active-link style
const style = document.createElement('style');
style.textContent = `.nav-link.active-link { color: var(--red) !important; }`;
document.head.appendChild(style);

// ── Set min date for booking ──
const bookDate = document.getElementById('bookTanggal');
const today = new Date().toISOString().split('T')[0];
bookDate.setAttribute('min', today);

// Update display tanggal dengan nama hari ketika input diubah
function updateDateDisplay() {
  const tanggal = bookDate.value;
  if (!tanggal) return;
  
  const tgl = new Date(tanggal);
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const tanggalFormatted = `${days[tgl.getDay()]} ${tgl.getDate()} ${months[tgl.getMonth()]} ${tgl.getFullYear()}`;
  
  // Update display atau simpan untuk digunakan nanti
  let displayEl = document.getElementById('dateDisplay');
  if (!displayEl) {
    displayEl = document.createElement('div');
    displayEl.id = 'dateDisplay';
    displayEl.style.cssText = `
      margin-top: 6px;
      font-size: 0.85rem;
      color: #d4191e;
      font-weight: 600;
      letter-spacing: 0.5px;
    `;
    bookDate.parentElement.appendChild(displayEl);
  }
  displayEl.textContent = 'Dipilih: ' + tanggalFormatted;
}

// Event listener for date input
bookDate.addEventListener('input', () => {
  updateDateDisplay();
  const d = new Date(bookDate.value);
  if (d.getDay() === 0) {
    showToast('Kami tutup setiap hari Minggu. Pilih hari lain.', 'error');
    bookDate.value = '';
    const displayEl = document.getElementById('dateDisplay');
    if (displayEl) displayEl.remove();
  }
});
