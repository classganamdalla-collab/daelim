const SITE_NAME = '금박원해요';
const SITE_PHONE = '02-1234-5678';
const SITE_ADDRESS = '경기도 안양시 대림대학교 홍지관 7층';

const navLinks = [
  { href: 'index.html', label: '홈', id: 'home' },
  { href: 'about.html', label: '센터소개', id: 'about' },
  { href: 'booking.html', label: '예약하기', id: 'booking' },
  { href: 'membership.html', label: '멤버십', id: 'membership' },
  { href: 'guide.html', label: '발달가이드', id: 'guide' },
  { href: 'checkup.html', label: '자가진단', id: 'checkup' },
  { href: 'community.html', label: '커뮤니티', id: 'community' },
  { href: 'mychild.html', label: '자녀관리', id: 'mychild' },
  { href: 'mypage.html', label: '마이페이지', id: 'mypage' },
];

function getCurrentPage() {
  const path = window.location.pathname;
  if (path.includes('about')) return 'about';
  if (path.includes('booking')) return 'booking';
  if (path.includes('membership')) return 'membership';
  if (path.includes('checkup')) return 'checkup';
  if (path.includes('community')) return 'community';
  if (path.includes('mychild')) return 'mychild';
  if (path.includes('mypage')) return 'mypage';
  if (path.includes('guide')) return 'guide';
  return 'home';
}

function createNavbar() {
  const currentPage = getCurrentPage();
  return `
    <nav id="navbar" class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 transition-shadow duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="flex items-center justify-between h-16">
          <a href="index.html" class="flex items-center gap-2 flex-shrink-0">
            <div class="w-7 h-7 bg-mint rounded-lg flex items-center justify-center flex-shrink-0">
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
              </svg>
            </div>
            <span class="font-bold text-gray-900 text-base tracking-tight">${SITE_NAME}</span>
          </a>
          <div class="hidden lg:flex items-center gap-0.5 xl:gap-1">
            ${navLinks.map(link => `
              <a href="${link.href}" class="px-2 xl:px-2.5 py-1.5 rounded-lg text-[11px] xl:text-xs font-medium transition-colors duration-200 whitespace-nowrap ${
                link.id === currentPage
                  ? 'text-mint bg-mint-light'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }">${link.label}</a>
            `).join('')}
          </div>
          <button id="mobile-menu-btn" class="lg:hidden p-2 text-gray-500 hover:text-gray-900 rounded-lg">
            <svg id="menu-icon-open" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
            <svg id="menu-icon-close" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div id="mobile-menu" class="hidden lg:hidden pb-4 border-t border-gray-50 mt-0.5 pt-3">
          <div class="grid grid-cols-3 gap-1">
            ${navLinks.map(link => `
              <a href="${link.href}" class="py-2.5 text-sm font-medium text-center rounded-xl ${
                link.id === currentPage ? 'text-mint bg-mint-light' : 'text-gray-600 hover:bg-gray-50'
              }">${link.label}</a>
            `).join('')}
          </div>
        </div>
      </div>
    </nav>
  `;
}

function createFooter() {
  return `
    <footer class="bg-gray-950 text-gray-500 pt-16 pb-8">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-gray-800">
          <div class="md:col-span-4">
            <div class="flex items-center gap-2 mb-4">
              <div class="w-8 h-8 bg-mint rounded-lg flex items-center justify-center">
                <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                </svg>
              </div>
              <span class="text-white font-bold text-lg">${SITE_NAME}</span>
            </div>
            <p class="text-sm leading-relaxed mb-5">언어재활치료와 키즈카페, 카페가 하나로.<br>아이의 말이 자라는 복합문화공간입니다.</p>
            <div class="flex gap-2.5">
              <a href="#" aria-label="Instagram" class="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-mint transition-colors duration-200">
                <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" aria-label="Facebook" class="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-mint transition-colors duration-200">
                <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" aria-label="TikTok" class="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-mint transition-colors duration-200">
                <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.67a8.28 8.28 0 004.84 1.56V6.78a4.85 4.85 0 01-1.07-.09z"/></svg>
              </a>
              <a href="#" aria-label="Naver Blog" class="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-mint transition-colors duration-200">
                <span class="text-white text-xs font-bold">N</span>
              </a>
            </div>
          </div>
          <div class="md:col-span-2 md:col-start-6">
            <h4 class="text-gray-300 font-semibold mb-4 text-sm">공간</h4>
            <ul class="space-y-2.5 text-sm">
              <li><a href="about.html#playzone" class="hover:text-gray-200 transition-colors">플레이존</a></li>
              <li><a href="about.html#speechzone" class="hover:text-gray-200 transition-colors">스피치존</a></li>
              <li><a href="about.html#cafe" class="hover:text-gray-200 transition-colors">패밀리카페</a></li>
            </ul>
          </div>
          <div class="md:col-span-2">
            <h4 class="text-gray-300 font-semibold mb-4 text-sm">서비스</h4>
            <ul class="space-y-2.5 text-sm">
              <li><a href="booking.html" class="hover:text-gray-200 transition-colors">온라인 예약</a></li>
              <li><a href="membership.html" class="hover:text-gray-200 transition-colors">멤버십 플랜</a></li>
              <li><a href="guide.html" class="hover:text-gray-200 transition-colors">발달가이드</a></li>
              <li><a href="checkup.html" class="hover:text-gray-200 transition-colors">자가진단</a></li>
              <li><a href="community.html" class="hover:text-gray-200 transition-colors">커뮤니티</a></li>
            </ul>
          </div>
          <div class="md:col-span-3">
            <h4 class="text-gray-300 font-semibold mb-4 text-sm">연락처</h4>
            <ul class="space-y-3 text-sm">
              <li class="flex items-start gap-2.5">
                <svg class="w-4 h-4 mt-0.5 text-mint flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <span>${SITE_PHONE}</span>
              </li>
              <li class="flex items-start gap-2.5">
                <svg class="w-4 h-4 mt-0.5 text-mint flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>${SITE_ADDRESS}</span>
              </li>
              <li class="flex items-start gap-2.5">
                <svg class="w-4 h-4 mt-0.5 text-mint flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span>평일 10:00–20:00<br>주말 10:00–18:00</span>
              </li>
            </ul>
          </div>
        </div>
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-6 text-xs gap-2">
          <p>© 2026 ${SITE_NAME}. All rights reserved.</p>
          <p>사업자등록번호: 123-45-67890 &nbsp;|&nbsp; 대표: 홍길동</p>
        </div>
      </div>
    </footer>
  `;
}

function initScrollAnimation() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

function initNavScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      navbar.classList.add('shadow-sm');
    } else {
      navbar.classList.remove('shadow-sm');
    }
  }, { passive: true });
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const isHidden = menu.classList.contains('hidden');
    menu.classList.toggle('hidden', !isHidden);
    iconOpen.classList.toggle('hidden', isHidden);
    iconClose.classList.toggle('hidden', !isHidden);
  });
}

function showToast(message, type = 'success') {
  const existing = document.getElementById('toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.className = `fixed bottom-6 left-1/2 z-50 px-6 py-3.5 rounded-2xl shadow-xl text-white text-sm font-medium flex items-center gap-2.5`;
  toast.style.transform = 'translateX(-50%) translateY(20px)';
  toast.style.opacity = '0';
  toast.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
  toast.style.background = type === 'success' ? '#1D9E75' : '#EF4444';

  const icon = type === 'success'
    ? `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`
    : `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`;

  toast.innerHTML = icon + message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

document.addEventListener('DOMContentLoaded', () => {
  const navPlaceholder = document.getElementById('navbar-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (navPlaceholder) navPlaceholder.innerHTML = createNavbar();
  if (footerPlaceholder) footerPlaceholder.innerHTML = createFooter();
  initNavScroll();
  initMobileMenu();
  setTimeout(initScrollAnimation, 50);
});
