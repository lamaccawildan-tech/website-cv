/**
 * WLDN studio - Main Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarEvents();
  initMobileMenu();
  initChatWidget();
  initDashboardInteractions();
  initScrollSync();
  initPortfolioFilters();
  initPortfolioModal();
});

// Toast notification helper
function showToast(message, type = 'info') {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'fixed top-5 right-5 z-50 flex flex-col gap-2 pointer-events-none';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  const bgColors = {
    info: 'bg-slate-900 border-slate-700 text-white',
    success: 'bg-[#18173d] border-[#fed136] text-[#fed136]',
    warning: 'bg-amber-900 border-amber-600 text-white'
  };

  toast.className = `${bgColors[type] || bgColors.info} border px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm font-medium toast-enter pointer-events-auto transition-all duration-300`;
  
  const icon = type === 'success' ? '✓' : 'ℹ';
  toast.innerHTML = `
    <span class="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs">${icon}</span>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('toast-enter');
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// 1. Navigation Bar Interactions
function initNavbarEvents() {
  const contentRight = document.getElementById('content-right');
  const navContactBtn = document.getElementById('nav-contact-btn');
  const chatModal = document.getElementById('chat-modal');
  const chatInput = document.getElementById('chat-input');
  const navLogo = document.getElementById('nav-logo');
  const homeLink = document.getElementById('nav-link-home');
  const workLink = document.getElementById('nav-link-work');

  // Contact Me button in navbar
  if (navContactBtn && chatModal) {
    navContactBtn.addEventListener('click', (e) => {
      e.preventDefault();
      chatModal.classList.remove('hidden');
      if (chatInput) chatInput.focus();
    });
  }

  // Home link click on index page -> scroll right container to top
  if (homeLink && contentRight) {
    homeLink.addEventListener('click', (e) => {
      const href = homeLink.getAttribute('href');
      if (href === '#' || href === '#home') {
        e.preventDefault();
        contentRight.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  // Dropdown service items
  document.querySelectorAll('.dropdown-service-item').forEach(item => {
    item.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        const serviceName = this.querySelector('p')?.innerText || 'Layanan';
        showToast(`Layanan terpilih: ${serviceName}`, 'info');
      }
    });
  });
}

// 2. Mobile Navigation Menu
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// 3. Chat Widget (Open modal, send messages, bot reply)
function initChatWidget() {
  const chatBubble = document.getElementById('chat-bubble-btn');
  const chatBox = document.getElementById('chat-modal');
  const closeChat = document.getElementById('close-chat-btn');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatMessages = document.getElementById('chat-messages');

  if (!chatBubble || !chatBox) return;

  chatBubble.addEventListener('click', () => {
    chatBox.classList.toggle('hidden');
    if (!chatBox.classList.contains('hidden') && chatInput) {
      chatInput.focus();
    }
  });

  if (closeChat) {
    closeChat.addEventListener('click', () => {
      chatBox.classList.add('hidden');
    });
  }

  if (chatForm && chatInput && chatMessages) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;

      // Add user message
      const userMsg = document.createElement('div');
      userMsg.className = 'flex justify-end mb-3';
      userMsg.innerHTML = `
        <div class="bg-[#fed136] text-neutral-900 rounded-2xl rounded-tr-none px-3.5 py-2 text-xs font-medium max-w-[80%] shadow-sm">
          ${escapeHtml(text)}
        </div>
      `;
      chatMessages.appendChild(userMsg);
      chatInput.value = '';
      chatMessages.scrollTop = chatMessages.scrollHeight;

      // Simulate bot reply
      setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'flex justify-start mb-3';
        botMsg.innerHTML = `
          <div class="bg-slate-100 text-slate-800 rounded-2xl rounded-tl-none px-3.5 py-2 text-xs font-normal max-w-[80%] shadow-sm">
            Halo! Terima kasih telah menghubungi WLDN studio. Ada yang bisa kami bantu seputar proyek website atau kebutuhan IT Anda?
          </div>
        `;
        chatMessages.appendChild(botMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 700);
    });
  }
}

// 4. Dashboard Card Interactions
function initDashboardInteractions() {
  // Checkbox toggle
  document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      const parentContainer = this.closest('.flex');
      if (parentContainer) {
        const titleEl = parentContainer.querySelector('p');
        if (titleEl) {
          if (this.checked) {
            titleEl.classList.add('task-completed');
            showToast('Tugas ditandai selesai!', 'info');
          } else {
            titleEl.classList.remove('task-completed');
          }
        }
      }
    });
  });

  // Run Payroll button
  const payrollBtn = document.getElementById('btn-run-payroll');
  if (payrollBtn) {
    payrollBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showToast('Siklus Payroll Desember berhasil diproses!', 'success');
    });
  }

  // Edit Widget button
  const editWidgetBtn = document.getElementById('btn-edit-widget');
  if (editWidgetBtn) {
    editWidgetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showToast('Mode Edit Widget diaktifkan untuk konfigurasi dashboard.', 'info');
    });
  }

  // Quick Action Pills
  document.querySelectorAll('.dashboard-pill').forEach(pill => {
    pill.addEventListener('click', function() {
      const text = this.innerText.trim();
      showToast(`Aksi cepat "${text}" dipilih`, 'info');
    });
  });
}

// 5. Scroll Sync: Forward wheel from stationary sidebar to scrollable white boxes
function initScrollSync() {
  const sidebar = document.getElementById('sidebar-left');
  const contentRight = document.getElementById('content-right');

  if (sidebar && contentRight) {
    sidebar.addEventListener('wheel', (e) => {
      if (window.innerWidth >= 1024) {
        contentRight.scrollTop += e.deltaY;
      }
    }, { passive: true });
  }
}

// 6. Portfolio Category Filters (For work.html)
function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll('.portfolio-filter-btn');
  const projectCards = document.querySelectorAll('.portfolio-card');

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const filter = this.getAttribute('data-filter');

      // Update active button state
      filterBtns.forEach(b => {
        b.classList.remove('bg-[#fed136]', 'text-neutral-900', 'font-bold');
        b.classList.add('bg-white/5', 'text-slate-300', 'hover:bg-white/10');
      });
      this.classList.remove('bg-white/5', 'text-slate-300', 'hover:bg-white/10');
      this.classList.add('bg-[#fed136]', 'text-neutral-900', 'font-bold');

      // Filter cards
      let visibleCount = 0;
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter || category.includes(filter)) {
          card.classList.remove('hidden');
          visibleCount++;
        } else {
          card.classList.add('hidden');
        }
      });

      showToast(`Menampilkan ${visibleCount} proyek untuk kategori ini`, 'info');
    });
  });
}

// 7. Portfolio Detail Modal (For work.html)
const projectData = {
  'fikri-saas': {
    title: 'FIKRIstudio - SaaS Design & Workforce Analytics Hub',
    tag: 'SaaS Platform & Web App',
    year: '2026',
    overview: 'Pengembangan landing page dan dashboard analitik SaaS high-fidelity untuk manajemen tenaga kerja modern, pemantauan payroll, dan pusat pelacakan tugas.',
    features: [
      'Visualisasi bar chart "Length of Service" dan metrik tingkatan staf.',
      'Sistem tracking payroll otomatis dengan status urgensi pembayaran.',
      'Ring chart "Employee Type" donat gradient interaktif.',
      'To-Do list dinamis dengan sistem checklist real-time.'
    ],
    tech: ['Tailwind CSS', 'JavaScript ES6+', 'HTML5 Semantic', 'Plus Jakarta Sans', 'Responsive Grid'],
    impact: 'Meningkatkan konversi lead sebesar 45% dan memangkas waktu load halaman di bawah 0.8 detik.'
  },
  'arnold-ghl': {
    title: 'Arnold N Unson - GoHighLevel CRM & Funnel Architecture',
    tag: 'CRM & Otomasi Digital',
    year: '2026',
    overview: 'Arsitektur portofolio mobile-first dengan gaya brutalisme modern, dilengkapi sistem automasi sub-account GoHighLevel, webhook Make/Zapier, dan integrasi direct billing.',
    features: [
      '120+ Turnkey Snapshots siap deploy dalam waktu kurang dari 5 menit.',
      'Integrasi conversational AI untuk 2-way SMS dan Instagram DM dispatch.',
      'Sinkronisasi webhook aman antara Stripe billing dan GoHighLevel membership.',
      'Desain mobile tab responsif dengan waktu muat super cepat.'
    ],
    tech: ['GoHighLevel', 'Make.com', 'Stripe API', 'Twilio A2P', 'Tailwind CSS', 'Conversational AI'],
    impact: 'Menghasilkan lebih dari $4.2M revenue klien dengan uptime SLA mencapai 99.8%.'
  },
  'corp-web': {
    title: 'High-Performance Corporate Website & Portal',
    tag: 'Web Development & Cloud',
    year: '2025',
    overview: 'Pengembangan portal korporat berkecepatan tinggi dengan arsitektur headless modern, struktur ramah SEO, dan proteksi server cloud enterprise.',
    features: [
      'Skor Google Lighthouse 99/100 pada performa, aksesibilitas, dan SEO.',
      'Integrasi formulir prospek dengan enkripsi data dan proteksi spam.',
      'Arsitektur cloud hosting dengan CDN global untuk waktu muat sub-detik.',
      'Panel manajemen konten yang intuitif untuk tim internal.'
    ],
    tech: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Cloudflare CDN', 'SSL Enterprise'],
    impact: 'Menaikkan organic traffic hingga 180% dalam 3 bulan pertama pasca peluncuran.'
  },
  'fintech-billing': {
    title: 'Fintech Automated Billing & Webhook Gateway',
    tag: 'Financial Technology',
    year: '2025',
    overview: 'Solusi pembayaran berulang dan manajemen invoice otomatis untuk perusahaan langganan (SaaS & membership) dengan proteksi failover webhook.',
    features: [
      'Dukungan multi-mata uang dan auto-debit langganan bulanan/tahunan.',
      'Buffer penanganan error webhook untuk memastikan nol payload data yang hilang.',
      'Dashboard analitik pendapatan berulang (MRR & ARR) real-time.',
      'Pembuatan faktur PDF instan dan pengiriman otomatis ke email pelanggan.'
    ],
    tech: ['Stripe Webhooks', 'Node.js', 'REST API', 'PostgreSQL', 'Tailwind CSS'],
    impact: 'Menghemat 45 jam kerja operasional setiap minggu bagi tim akuntansi.'
  },
  'it-infra': {
    title: 'Enterprise IT Infrastructure & Cloud Server Rig',
    tag: 'IT Support & Infrastructure',
    year: '2026',
    overview: 'Perancangan arsitektur jaringan lokal kantor, konfigurasi server Linux di cloud, sistem backup otomatis multi-zona, dan audit keamanan firewall zero-trust.',
    features: [
      'Setup workstation dev & helpdesk remote dengan akses VPN aman.',
      'Automasi backup harian ke cloud storage dengan enkripsi AES-256.',
      'Monitoring uptime server 24/7 dengan peringatan instan via Telegram/Slack.',
      'Optimalisasi bandwidth jaringan untuk kelancaran video conference dan transfer data besar.'
    ],
    tech: ['Linux Ubuntu/Debian', 'Cloud VPS', 'WireGuard VPN', 'Bash Scripting', 'Nginx Reverse Proxy'],
    impact: 'Mempertahankan 99.9% uptime server tanpa downtime tak terduga selama setahun penuh.'
  },
  'ai-dispatch': {
    title: 'Conversational Lead Dispatch & Auto-Booking Bot',
    tag: 'AI & Automation Workflow',
    year: '2026',
    overview: 'Mesin kualifikasi prospek berbasis AI yang merespons pertanyaan calon klien dalam 60 detik dan menjadwalkan konsultasi langsung ke Google Calendar.',
    features: [
      'Pelatihan model bahasa khusus berdasarkan dokumen penawaran layanan.',
      'Deteksi sentimen prospek untuk mengarahkan ke jadwal prioritas.',
      'Integrasi 2 arah dengan kalender untuk mencegah double booking.',
      'Notifikasi real-time langsung ke ponsel konsultan saat jadwal terisi.'
    ],
    tech: ['OpenAI API', 'Google Calendar API', 'Make.com Router', 'Twilio Webhooks', 'JSON Schema'],
    impact: 'Mempersingkat respon awal dari 3 jam menjadi 18 detik (+310% lead-to-booking).'
  }
};

function initPortfolioModal() {
  const modal = document.getElementById('project-detail-modal');
  const closeModalBtn = document.getElementById('close-project-modal-btn');
  const modalBackdrop = document.getElementById('project-modal-backdrop');

  if (!modal) return;

  // Open modal buttons
  document.querySelectorAll('.open-project-modal-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const projectId = this.getAttribute('data-project-id');
      const data = projectData[projectId];
      if (!data) return;

      document.getElementById('modal-project-title').innerText = data.title;
      document.getElementById('modal-project-tag').innerText = data.tag;
      document.getElementById('modal-project-year').innerText = data.year;
      document.getElementById('modal-project-overview').innerText = data.overview;
      document.getElementById('modal-project-impact').innerText = data.impact;

      // Features list
      const featuresEl = document.getElementById('modal-project-features');
      featuresEl.innerHTML = '';
      data.features.forEach(f => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-2 text-xs text-slate-300';
        li.innerHTML = `<span class="text-[#fed136] font-bold">✓</span><span>${f}</span>`;
        featuresEl.appendChild(li);
      });

      // Tech tags
      const techEl = document.getElementById('modal-project-tech');
      techEl.innerHTML = '';
      data.tech.forEach(t => {
        const span = document.createElement('span');
        span.className = 'px-2.5 py-1 rounded-md bg-white/10 text-white font-medium text-[11px] border border-white/10';
        span.innerText = t;
        techEl.appendChild(span);
      });

      modal.classList.remove('hidden');
    });
  });

  const closeModal = () => modal.classList.add('hidden');
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
}

function escapeHtml(string) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(string));
  return div.innerHTML;
}
