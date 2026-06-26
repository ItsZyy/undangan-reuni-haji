/* ============================================================
   REUNI HAJI 2024 - Undangan Digital
   File    : script.js
   Author  : Panitia Reuni Haji 2024
   ============================================================ */

'use strict';

// ============================================================
// 1. DATA KONFIGURASI (Mudah diganti)
// ============================================================
const CONFIG = {
  // Tanggal acara (tahun, bulan-0, hari, jam, menit, detik)
  eventDate: new Date(2026, 6, 5, 8, 0, 0), // 5 Juli 2026 08:00 WIB

  // Data galeri — 21 foto dari assets/images/foto{1-21}.jpeg
  gallery: [],

  // Nama default jika tidak ada parameter URL
  defaultGuest: 'Bapak H., Ibu Hj. beserta rombongan KBIH',

  // Endpoint Google Apps Script untuk integrasi Buku Tamu ke Google Sheets
  guestBookEndpoint: 'https://script.google.com/macros/s/AKfycbzSqKwN7uKGzxhC3EtFqQWka9B8kfFv8PPFx6JwxSvLRaVTs7LVFkaHGgS8xDmkjVB9qw/exec',
};

// Generate 22 foto
for (let i = 1; i <= 22; i++) {
  CONFIG.gallery.push({
    id: i,
    src: `assets/images/foto${i}.jpeg`,
    alt: `Kenangan Haji ${i}`,
  });
}

// ============================================================
// 2. DOM READY - Inisialisasi
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initGuestName();
  initParticles();
  initNavbar();
  initSmoothScroll();
  initCountdown();
  initGallery();
  initLightbox();
  initRSVP();
  initScrollToTop();
  initFadeUp();
  initMusicPlayer();
  initMusicPlayOnOpen();
});

// ============================================================
// 3. LOADING SCREEN
// ============================================================
function initLoadingScreen() {
  const loadingScreen = document.getElementById('loading-screen');
  const openBtn = document.getElementById('openUndangan');

  // Cegah browser mengingat posisi scroll setelah refresh
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  // Paksa halaman ke atas sebelum kunci scroll
  window.scrollTo(0, 0);

  // Kunci scroll sampai undangan dibuka
  document.body.style.overflow = 'hidden';

  // Sembunyikan loading setelah 2.5 detik (scroll tetap terkunci)
  setTimeout(() => {
    loadingScreen.classList.add('hidden');
  }, 2500);

  // Tombol "Buka Undangan" buka kunci scroll dan scroll ke sambutan
  openBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loadingScreen.classList.add('hidden');
    document.body.style.overflow = '';
    // Scroll ke section sambutan
    document.getElementById('sambutan').scrollIntoView({ behavior: 'smooth' });
  });
}

// ============================================================
// 4. NAMA TAMU DARI URL
// ============================================================
function initGuestName() {
  const params = new URLSearchParams(window.location.search);
  const guestName = params.get('to') || CONFIG.defaultGuest;
  const greetingEl = document.getElementById('heroGreeting');

  if (greetingEl) {
    const idx = guestName.indexOf('beserta');
    if (idx !== -1) {
      greetingEl.innerHTML = `Kepada Yth. ${guestName.slice(0, idx).trim()}<br>${guestName.slice(idx)}`;
    } else {
      greetingEl.textContent = `Kepada Yth. ${guestName}`;
    }
  }
}

// ============================================================
// 5. PARTICLE EFFECTS
// ============================================================
function initParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.width = `${Math.random() * 4 + 2}px`;
    particle.style.height = particle.style.width;
    particle.style.animationDuration = `${Math.random() * 15 + 10}s`;
    particle.style.animationDelay = `${Math.random() * 10}s`;
    container.appendChild(particle);
  }
}

// ============================================================
// 6. NAVBAR
// ============================================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navbarToggle');
  const menu = document.getElementById('navbarMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link berdasarkan scroll position
    updateActiveNavLink();
  });

  // Hamburger toggle
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
  });

  // Tutup menu saat link diklik
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      menu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Tutup menu saat klik di luar
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && menu.classList.contains('active')) {
      toggle.classList.remove('active');
      menu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// Update active nav link berdasarkan scroll
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ============================================================
// 7. SMOOTH SCROLL (Fallback untuk browser lama)
// ============================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ============================================================
// 8. COUNTDOWN TIMER
// ============================================================
function initCountdown() {
  const eventDate = CONFIG.eventDate.getTime();
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance < 0) {
      // Acara sudah lewat
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  // Update setiap detik
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ============================================================
// 9. GALERI — Masonry Grid dengan 21 Foto
// ============================================================
function initGallery() {
  const grid = document.getElementById('galeriGrid');
  if (!grid) return;

  CONFIG.gallery.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'galeri-item';
    div.dataset.index = index;

    // Image element
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.loading = 'lazy';

    // Error handling: fallback placeholder jika gambar gagal load
    img.onerror = function () {
      console.warn(`Foto tidak ditemukan: ${item.src}`);
      this.style.display = 'none';
      // Tampilkan placeholder
      const placeholder = document.createElement('div');
      placeholder.className = 'galeri-placeholder';
      placeholder.innerHTML = '<i class="fas fa-image"></i>';
      div.insertBefore(placeholder, div.firstChild);
    };

    // Overlay dengan ikon zoom
    const overlay = document.createElement('div');
    overlay.className = 'galeri-overlay';
    overlay.innerHTML = '<i class="fas fa-search-plus"></i>';

    div.appendChild(img);
    div.appendChild(overlay);

    // Klik untuk lightbox
    div.addEventListener('click', () => {
      openLightbox(index);
    });

    grid.appendChild(div);
  });

  // Observasi fade-in saat scroll (masonry items)
  observeGalleryItems();
}

/**
 * IntersectionObserver untuk animasi fade-in pada setiap item galeri
 */
function observeGalleryItems() {
  const items = document.querySelectorAll('.galeri-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -30px 0px',
  });

  items.forEach((item) => observer.observe(item));
}

// ============================================================
// 10. LIGHTBOX — 3D Card Carousel / Cover Flow
// ============================================================
let currentLightboxIndex = 0;
let isTransitioning = false;

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const track = document.getElementById('carouselTrack');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const downloadBtn = document.getElementById('lightboxDownload');

  // Build all cards
  CONFIG.gallery.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'carousel-card';
    card.dataset.index = index;

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.draggable = false;
    card.appendChild(img);

    card.addEventListener('click', () => {
      const cardIdx = parseInt(card.dataset.index);
      if (cardIdx === currentLightboxIndex) return;
      const diff = cardDiff(cardIdx, currentLightboxIndex);
      navigateLightbox(diff > 0 ? 1 : -1);
    });

    track.appendChild(card);
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => navigateLightbox(-1));
  nextBtn.addEventListener('click', () => navigateLightbox(1));
  downloadBtn.addEventListener('click', downloadCurrentImage);

  // Close on backdrop click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === document.getElementById('carouselContainer')) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  // Swipe gesture
  let swipeStartX = 0;
  let swipeStartY = 0;

  lightbox.addEventListener('touchstart', (e) => {
    swipeStartX = e.changedTouches[0].screenX;
    swipeStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  lightbox.addEventListener('touchmove', (e) => {
    const deltaY = Math.abs(e.changedTouches[0].screenY - swipeStartY);
    const deltaX = Math.abs(e.changedTouches[0].screenX - swipeStartX);
    if (deltaX > deltaY && deltaX > 10) {
      e.preventDefault();
    }
  }, { passive: false });

  lightbox.addEventListener('touchend', (e) => {
    const endX = e.changedTouches[0].screenX;
    const deltaX = endX - swipeStartX;
    if (Math.abs(deltaX) > 50) {
      navigateLightbox(deltaX > 0 ? -1 : 1);
    }
  }, { passive: true });
}

/** Shortest circular distance between two indices */
function cardDiff(a, b) {
  const total = CONFIG.gallery.length;
  const d = a - b;
  return Math.abs(d) > total / 2 ? (d > 0 ? d - total : d + total) : d;
}

/** Returns transform values for a given relative position */
function getCardTransform(relPos) {
  const abs = Math.abs(relPos);
  const sign = Math.sign(relPos) || 0;
  const isMobile = window.innerWidth <= 768;

  if (relPos === 0) {
    return { tx: 0, tz: 0, sc: 1, ry: 0, op: 1, bl: 0, zi: 100, active: true };
  }

  if (isMobile) {
    if (abs === 1) return { tx: sign*26, tz: -40, sc: 0.82, ry: sign*-10, op: 0.65, bl: 0, zi: 80, active: false };
    if (abs === 2) return { tx: sign*56, tz: -80, sc: 0.62, ry: sign*-20, op: 0.3,  bl: 0, zi: 60, active: false };
    return           { tx: sign*85, tz: -120, sc: 0.40, ry: sign*-30, op: 0,    bl: 0, zi: 40, active: false };
  }

  if (abs === 1) return { tx: sign*34, tz: -80,  sc: 0.76, ry: sign*-14, op: 0.7,  bl: 1, zi: 80, active: false };
  if (abs === 2) return { tx: sign*64, tz: -160, sc: 0.56, ry: sign*-26, op: 0.4,  bl: 2, zi: 60, active: false };
  if (abs === 3) return { tx: sign*92, tz: -240, sc: 0.36, ry: sign*-38, op: 0.12, bl: 4, zi: 40, active: false };
  return           { tx: sign*120,tz: -320, sc: 0.18, ry: sign*-50, op: 0,    bl: 6, zi: 20, active: false };
}

function updateCarousel() {
  const cards = document.querySelectorAll('.carousel-card');
  const counter = document.getElementById('lightboxCounter');

  cards.forEach((card) => {
    const idx = parseInt(card.dataset.index);
    const diff = cardDiff(idx, currentLightboxIndex);
    const t = getCardTransform(diff);

    card.style.transform =
      `translateX(${t.tx}%) translate(-50%, -50%) translateZ(${t.tz}px) scale(${t.sc}) rotateY(${t.ry}deg)`;
    card.style.opacity = t.op;
    card.style.zIndex = t.zi;
    card.style.filter = t.bl ? `blur(${t.bl}px)` : 'none';
    card.style.pointerEvents = t.op > 0 ? 'auto' : 'none';
    card.classList.toggle('active-card', t.active);
  });

  counter.textContent = `${currentLightboxIndex + 1} / ${CONFIG.gallery.length}`;
}

function openLightbox(index) {
  const lightbox = document.getElementById('lightbox');
  const cards = document.querySelectorAll('.carousel-card');

  currentLightboxIndex = index;

  // Stack all cards at center (no transition) for entrance animation
  cards.forEach((card) => {
    card.style.transition = 'none';
    card.style.transform = 'translate(-50%, -50%) scale(1)';
    card.style.opacity = '1';
    card.style.filter = 'none';
    card.style.zIndex = '10';
    card.style.pointerEvents = 'none';
  });

  // Show lightbox with cards stacked
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Force reflow, then enable transitions and fan out from center
  void lightbox.offsetHeight;
  cards.forEach((card) => card.style.transition = '');
  updateCarousel();
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function navigateLightbox(direction) {
  if (isTransitioning) return;
  isTransitioning = true;

  const total = CONFIG.gallery.length;
  currentLightboxIndex = (currentLightboxIndex + direction + total) % total;
  updateCarousel();

  setTimeout(() => { isTransitioning = false; }, 500);
}

function downloadCurrentImage() {
  const item = CONFIG.gallery[currentLightboxIndex];
  const link = document.createElement('a');
  link.href = item.src;
  link.download = item.src.split('/').pop() || `foto-${item.id}.jpeg`;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ============================================================
// 11. RSVP / BUKU TAMU
// ============================================================
function initRSVP() {
  const form = document.getElementById('rsvpForm');
  const nameInput = document.getElementById('guestName');
  const attendanceSelect = document.getElementById('guestAttendance');
  const messageTextarea = document.getElementById('guestMessage');
  const nameError = document.getElementById('nameError');
  const attendanceError = document.getElementById('attendanceError');
  const messagesList = document.getElementById('messagesList');
  const submitButton = form.querySelector('.rsvp-submit');
  const submitButtonContent = submitButton.innerHTML;
  const requestTimeout = 15000;

  // Tampilkan loading dan ambil data buku tamu dari Google Sheets
  showLoadingMessages();
  fetchGuestBookData();

  // Form submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Reset errors
    nameError.classList.remove('visible');
    attendanceError.classList.remove('visible');
    nameInput.classList.remove('error');
    attendanceSelect.classList.remove('error');

    let isValid = true;

    // Validasi nama
    const name = nameInput.value.trim();
    if (!name) {
      nameError.classList.add('visible');
      nameInput.classList.add('error');
      isValid = false;
    }

    // Validasi kehadiran
    const attendance = attendanceSelect.value;
    if (!attendance) {
      attendanceError.classList.add('visible');
      attendanceSelect.classList.add('error');
      isValid = false;
    }

    if (!isValid) return;

    const message = messageTextarea.value.trim();

    setSubmitLoading(true);

    try {
      // Kirim data Buku Tamu sebagai JSON; kolom Waktu diisi otomatis oleh Google Apps Script.
      await submitGuestBookToSheets({ name, attendance, message }, requestTimeout);

      form.reset();
      showNotification('Terima kasih, pesan Anda berhasil dikirim.', 'success');
      // Refresh daftar pesan dari server
      fetchGuestBookData();
    } catch (error) {
      showNotification(error.message || 'Pesan gagal dikirim. Silakan coba lagi.', 'error');
    } finally {
      setSubmitLoading(false);
    }
  });

  // Hapus error saat user mengetik
  nameInput.addEventListener('input', () => {
    nameError.classList.remove('visible');
    nameInput.classList.remove('error');
  });

  attendanceSelect.addEventListener('change', () => {
    attendanceError.classList.remove('visible');
    attendanceSelect.classList.remove('error');
  });

  function setSubmitLoading(isLoading) {
    submitButton.disabled = isLoading;
    submitButton.setAttribute('aria-busy', String(isLoading));
    submitButton.innerHTML = isLoading
      ? '<i class="fas fa-spinner fa-spin"></i> Mengirim...'
      : submitButtonContent;
  }

  async function submitGuestBookToSheets({ name, attendance, message }, timeoutMs) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    const payload = {
      nama: name,
      kehadiran: attendance,
      pesan: message,
    };
    const requestBody = JSON.stringify(payload);

    try {
      console.group('[Buku Tamu] Submit Google Sheets');
      console.log('Endpoint:', CONFIG.guestBookEndpoint);
      console.log('Payload:', payload);
      console.log('Request body:', requestBody);

      const response = await fetch(CONFIG.guestBookEndpoint, {
        method: 'POST',
        headers: {
          // Google Apps Script lebih stabil tanpa CORS preflight; body tetap JSON untuk JSON.parse(e.postData.contents).
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: requestBody,
        signal: controller.signal,
      });

      console.log('Response status:', response.status, response.statusText);

      if (!response.ok) {
        throw new Error('Server belum dapat menerima pesan. Silakan coba lagi.');
      }

      const responseText = await response.text();
      console.log('Response text:', responseText);
      validateSheetsResponse(responseText);
    } catch (error) {
      console.error('[Buku Tamu] Request error:', error);

      if (error.name === 'AbortError') {
        throw new Error('Pengiriman terlalu lama. Periksa koneksi internet lalu coba lagi.');
      }

      if (error instanceof TypeError) {
        throw new Error(`Request gagal: ${error.message}`);
      }

      throw error;
    } finally {
      console.groupEnd();
      clearTimeout(timeoutId);
    }
  }

  function validateSheetsResponse(responseText) {
    const trimmedResponse = responseText.trim();

    if (!trimmedResponse) {
      throw new Error('Respons server tidak valid. Silakan coba lagi.');
    }

    if (trimmedResponse.startsWith('<')) {
      throw new Error('Respons server tidak valid. Silakan coba lagi.');
    }

    try {
      const data = JSON.parse(trimmedResponse);
      const isSuccess = data.success === true || data.status === 'success' || data.result === 'success';

      if (!isSuccess) {
        throw new Error(data.message || 'Respons server tidak valid. Silakan coba lagi.');
      }

      return;
    } catch (error) {
      if (error instanceof SyntaxError) {
        const textResponseIsSuccess = /^(success|ok|berhasil)$/i.test(trimmedResponse);
        if (textResponseIsSuccess) return;
      }

      throw error;
    }
  }

  function showEmptyMessages() {
    messagesList.innerHTML = '<p class="messages-empty">Belum ada pesan. Jadilah yang pertama!</p>';
  }

  function addMessageToList(msg) {
    // Hapus pesan "belum ada"
    const emptyEl = messagesList.querySelector('.messages-empty');
    if (emptyEl) emptyEl.remove();

    const div = document.createElement('div');
    div.className = 'message-item';

    // Badge class
    let badgeClass = '';
    if (msg.attendance === 'Tidak Hadir') badgeClass = 'tidak-hadir';
    if (msg.attendance === 'Ragu') badgeClass = 'ragu';

    div.innerHTML = `
      <div class="message-name">
        ${escapeHtml(msg.name)}
        <span class="message-badge ${badgeClass}">${escapeHtml(msg.attendance)}</span>
      </div>
      ${msg.message ? `<p class="message-text">${escapeHtml(msg.message)}</p>` : ''}
      <p class="message-time">${formatTimestamp(msg.timestamp)}</p>
    `;

    messagesList.prepend(div);
  }

  function showNotification(message, type = 'success') {
    const existingNotification = document.querySelector('.rsvp-notification');
    if (existingNotification) existingNotification.remove();

    const notification = document.createElement('div');
    notification.className = `rsvp-notification ${type}`;
    notification.textContent = message;
    notification.setAttribute('role', 'status');
    notification.style.cssText = `
      position: fixed;
      left: 50%;
      bottom: 24px;
      z-index: 9999;
      max-width: min(90vw, 420px);
      padding: 12px 18px;
      border-radius: 12px;
      background: ${type === 'success' ? '#0d9488' : '#ef4444'};
      color: #ffffff;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
      font-size: 0.9rem;
      line-height: 1.5;
      text-align: center;
    `;

    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 4000);
  }

  // Escape HTML untuk keamanan
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // ============================================================
  // FETCH & RENDER BUKU TAMU DARI GOOGLE SHEETS
  // ============================================================

  function showLoadingMessages() {
    messagesList.innerHTML = '<p class="messages-loading"><i class="fas fa-spinner fa-spin"></i> Memuat ucapan dan doa...</p>';
  }

  function showErrorMessages(detail) {
    const hint = detail ? `<br><span style="font-size:0.8rem;opacity:0.6;">${detail}</span>` : '';
    messagesList.innerHTML = `<p class="messages-loading" style="color:var(--gray-light);font-style:italic;">Gagal memuat pesan. Periksa koneksi internet.${hint}</p>`;
  }

  function renderMessages(messages) {
    messagesList.innerHTML = '';
    if (!messages.length) {
      messagesList.innerHTML = '<p class="messages-empty">Belum ada pesan. Jadilah yang pertama!</p>';
      return;
    }
    // Server returns newest-first; iterate backward so prepend gives newest-on-top
    for (let i = messages.length - 1; i >= 0; i--) {
      const msg = messages[i];
      addMessageToList({
        name: msg.nama || msg.name || 'Anonim',
        attendance: msg.kehadiran || msg.attendance || '',
        message: msg.pesan || msg.message || '',
        timestamp: msg.waktu || msg.timestamp || '',
      });
    }
  }

  async function fetchGuestBookData() {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), requestTimeout);

    try {
      console.group('[Buku Tamu] Fetch GET');
      console.log('Endpoint:', CONFIG.guestBookEndpoint);

      const response = await fetch(CONFIG.guestBookEndpoint, {
        method: 'GET',
        signal: controller.signal,
      });

      const rawText = await response.text();
      const trimmed = rawText.trim();

      console.log('HTTP Status:', response.status);
      console.log('Response text (first 500 chars):', trimmed.substring(0, 500));

      let data;
      try {
        data = JSON.parse(trimmed);
      } catch (parseError) {
        console.error('[Buku Tamu] Response BUKAN JSON. Received:', trimmed.substring(0, 200));
        console.error('[Buku Tamu] Parse error:', parseError.message);
        showErrorMessages('Server belum dikonfigurasi. Hubungi pengembang.');
        console.groupEnd();
        return;
      }

      if (data.success && Array.isArray(data.data)) {
        console.log(`[Buku Tamu] Berhasil memuat ${data.data.length} pesan`);
        renderMessages(data.data);
      } else {
        console.error('[Buku Tamu] Response format tidak dikenal:', data);
        showErrorMessages('Format data tidak sesuai.');
      }
    } catch (error) {
      console.error('[Buku Tamu] Gagal mengambil data:', error);
      if (error.name === 'AbortError') {
        showErrorMessages('Waktu habis. Coba lagi.');
      } else {
        showErrorMessages(error.message || 'Terjadi kesalahan.');
      }
    } finally {
      console.groupEnd();
      clearTimeout(timeoutId);
    }
  }
}

// ============================================================
// 11b. FORMAT TIMESTAMP BUKU TAMU
// ============================================================
function formatTimestamp(isoString) {
  if (!isoString) return '';

  const date = new Date(isoString);
  if (isNaN(date.getTime())) return '';

  const dateStr = date.toLocaleDateString('id-ID', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const timeStr = date.toLocaleTimeString('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  return `${dateStr} • ${timeStr} WIB`;
}

// ============================================================
// 12. SCROLL TO TOP
// ============================================================
function initScrollToTop() {
  const btn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================================
// 13. FADE-UP ANIMATION ON SCROLL
// ============================================================
function initFadeUp() {
  const elements = document.querySelectorAll('.fade-up');

  // Intersection Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optional: unobserve setelah animasi
        // observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  });

  elements.forEach(el => observer.observe(el));
}

// ============================================================
// 14. MUSIC PLAYER
// ============================================================
/**
 * Manajemen musik latar.
 * - Musik tidak diputar otomatis saat halaman dibuka.
 * - Musik mulai diputar ketika tombol "Buka Undangan" ditekan.
 * - Musik akan loop terus setelah diputar.
 * - Tombol floating untuk play/pause dengan ikon berubah.
 */

// State musik global
const musicState = {
  isPlaying: false,
  hasStarted: false, // Apakah musik pernah diputar pertama kali
};

function initMusicPlayer() {
  const toggle = document.getElementById('musicToggle');
  const audio = document.getElementById('bgMusic');

  // Toggle play/pause manual via floating button
  toggle.addEventListener('click', () => {
    if (!musicState.hasStarted) {
      // Jika musik belum pernah dimulai, mulai dari awal
      startMusic(toggle, audio);
    } else {
      // Toggle play/pause
      togglePlayPause(toggle, audio);
    }
  });

  // Reset jika audio selesai (loop, jadi ini hanya fallback)
  audio.addEventListener('ended', () => {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  });

  // Jika audio error (misal file tidak ditemukan)
  audio.addEventListener('error', () => {
    console.warn('Audio tidak dapat dimuat. Periksa path file musik.');
    toggle.style.opacity = '0.5';
  });
}

/**
 * Mulai musik dari awal (dipanggil saat pertama kali)
 */
function startMusic(toggle, audio) {
  const playPromise = audio.play();

  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        musicState.isPlaying = true;
        musicState.hasStarted = true;
        toggle.classList.add('playing');
      })
      .catch((error) => {
        // Autoplay diblokir browser
        console.warn('Autoplay diblokir:', error);
        toggle.classList.remove('playing');
        musicState.isPlaying = false;
      });
  }
}

/**
 * Toggle play/pause musik yang sudah berjalan
 */
function togglePlayPause(toggle, audio) {
  if (musicState.isPlaying) {
    // Pause
    audio.pause();
    toggle.classList.remove('playing');
    musicState.isPlaying = false;
  } else {
    // Resume
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          toggle.classList.add('playing');
          musicState.isPlaying = true;
        })
        .catch(() => {});
    }
  }
}

/**
 * Hook: Musik mulai ketika tombol "Buka Undangan" ditekan
 */
function initMusicPlayOnOpen() {
  const openBtn = document.getElementById('openUndangan');
  const toggle = document.getElementById('musicToggle');
  const audio = document.getElementById('bgMusic');

  openBtn.addEventListener('click', () => {
    // Jika musik belum pernah diputar, mulai sekarang
    if (!musicState.hasStarted) {
      startMusic(toggle, audio);
    }
  });
}

// ============================================================
// 15. SIMPAN KE KALENDER & BAGIKAN UNDANGAN
// ============================================================
const EVENT_DATA = {
  title: 'Reuni Haji 2024',
  date: '20260705',
  startTime: '080000',
  endTime: '120000',
  location: 'Kediaman Ibu Hj. Ining',
  address: 'Kp. Sukamaju RT 013 / RW 007, Desa Sukajadi, Kec. Pondoksalam, Kab. Purwakarta, Jawa Barat',
  details: 'Acara Reuni Haji 2024\n\nKediaman Ibu Hj. Ining\nKp. Sukamaju RT 013 / RW 007\nDesa Sukajadi, Kec. Pondoksalam\nKab. Purwakarta, Jawa Barat',
};

function saveToCalendar() {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: EVENT_DATA.title,
    dates: `${EVENT_DATA.date}T${EVENT_DATA.startTime}/${EVENT_DATA.date}T${EVENT_DATA.endTime}`,
    details: EVENT_DATA.details,
    location: EVENT_DATA.address,
    sf: 'true',
    output: 'xml',
  });
  window.open(`https://www.google.com/calendar/render?${params.toString()}`, '_blank');
}

function shareInvitation() {
  const shareData = {
    title: 'Reuni Haji 2024',
    text: `Assalamu'alaikum,\n\nKami mengundang Anda untuk hadir di acara Reuni Haji 2024.\n\n\ud83d\udcc5 Minggu, 5 Juli 2026\n\ud83d\udd50 08:00 - 12:00 WIB\n\ud83d\udccd Kediaman Ibu Hj. Ining\n\nLihat undangan lengkap:`,
    url: window.location.href,
  };

  if (navigator.share) {
    navigator.share(shareData).catch(() => {});
  } else {
    openSharePopup();
  }
}

function openSharePopup() {
  const popup = document.getElementById('sharePopup');
  const backdrop = document.getElementById('sharePopupBackdrop');
  if (!popup || !backdrop) return;
  popup.classList.add('active');
  backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSharePopup() {
  const popup = document.getElementById('sharePopup');
  const backdrop = document.getElementById('sharePopupBackdrop');
  if (!popup || !backdrop) return;
  popup.classList.remove('active');
  backdrop.classList.remove('active');
  document.body.style.overflow = '';
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showAksiNotification('Link undangan berhasil disalin!');
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = window.location.href;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showAksiNotification('Link undangan berhasil disalin!');
  }
  closeSharePopup();
}

function shareWhatsApp() {
  const text = encodeURIComponent(
    `Assalamu'alaikum,\n\nKami mengundang Anda untuk hadir di acara Reuni Haji 2024.\n\n\ud83d\udcc5 Minggu, 5 Juli 2026\n\ud83d\udd50 08:00 - 12:00 WIB\n\ud83d\udccd Kediaman Ibu Hj. Ining\n\nLihat undangan lengkap: ${window.location.href}`
  );
  window.open(`https://wa.me/?text=${text}`, '_blank');
  closeSharePopup();
}

function showAksiNotification(message) {
  const existing = document.querySelector('.aksi-notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = 'aksi-notification';
  notification.textContent = message;
  notification.setAttribute('role', 'status');
  document.body.appendChild(notification);

  setTimeout(() => notification.remove(), 3500);
}

// Tutup share popup dengan tombol Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const popup = document.getElementById('sharePopup');
    if (popup && popup.classList.contains('active')) {
      closeSharePopup();
    }
  }
});
