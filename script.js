/* ===================================================== */
/* LUMINA - Main Script                                  */
/* EDIT: WhatsApp number + SERVICES/GALLERY data below   */
/* ===================================================== */
const WHATSAPP_NUMBER = '201507077787'; // 01507077787
const fmt = n => Math.round(n).toLocaleString('en-US');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- DATA: Services & Gallery (EDIT HERE) ---------- */
const SERVICES = [
  { id: 'laser-full', icon: 'fa-bolt', name: 'ليزر إزالة الشعر — الجسم كامل', desc: 'جلسة متكاملة بأحدث أجهزة الليزر البارد، آمنة على كل أنواع البشرة مع تبريد فوري.', price: 1899, oldPrice: 2800, duration: 90, img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80&auto=format&fit=crop' },
  { id: 'hydra', icon: 'fa-droplet', name: 'هيدرا فيشل ونضارة فورية', desc: 'تنظيف عميق وترطيب مكثف ولمعة فورية — مثالي قبل أي مناسبة. نتيجة من أول جلسة.', price: 599, oldPrice: 850, duration: 60, img: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900&q=80&auto=format&fit=crop' },
  { id: 'hair-color', icon: 'fa-scissors', name: 'صبغة شعر + علاج وبروتين', desc: 'صبغة احترافية بدون ضرر مع علاج ترميمي يعيد لشعرك لمعانه وحيويته.', price: 1199, oldPrice: 1600, duration: 120, img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=900&q=80&auto=format&fit=crop' },
  { id: 'makeup', icon: 'fa-wand-magic-sparkles', name: 'مكياج سواريه احترافي', desc: 'لوك سهرة فاخر بمنتجات أصلية وثبات كامل طوال اليوم، مع لمسات تناسب ملامحك.', price: 950, oldPrice: 1300, duration: 60, img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900&q=80&auto=format&fit=crop' },
  { id: 'nails', icon: 'fa-hand-sparkles', name: 'مانيكير وباديكير سبا', desc: 'عناية كاملة بالأظافر واليدين والقدمين بجلسة سبا مريحة ومنتجات فاخرة.', price: 299, oldPrice: 450, duration: 45, img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=80&auto=format&fit=crop' },
  { id: 'bridal', icon: 'fa-crown', name: 'باقة العروسة الشاملة', desc: 'مكياج وتسريحة وبشرة جاهزة ليومك الكبير: هيدرا فيشل + مكياج عروس + عناية كاملة.', price: 3499, oldPrice: 5000, duration: 180, img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=900&q=80&auto=format&fit=crop' },
];

const GALLERY = [
  { img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80&auto=format&fit=crop', cat: 'laser', title: 'جلسات الليزر' },
  { img: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80&auto=format&fit=crop', cat: 'laser', title: 'عناية بالبشرة' },
  { img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800&q=80&auto=format&fit=crop', cat: 'hair', title: 'تصفيف الشعر' },
  { img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80&auto=format&fit=crop', cat: 'hair', title: 'صبغة وعلاج' },
  { img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80&auto=format&fit=crop', cat: 'makeup', title: 'مكياج احترافي' },
  { img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80&auto=format&fit=crop', cat: 'makeup', title: 'عناية بالأظافر' },
];

/* ---------- Toast ---------- */
function toast(msg, type = 'success') {
  const box = document.getElementById('toasts');
  const el = document.createElement('div');
  el.className = 'toast' + (type === 'error' ? ' error' : '');
  el.innerHTML = `<i class="fa-solid ${type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check'}"></i><span>${msg}</span>`;
  box.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 380); }, 3000);
}

/* ---------- Render services ---------- */
const servicesGrid = document.getElementById('servicesGrid');
servicesGrid.innerHTML = SERVICES.map((s, i) => `
  <article class="service-card" style="animation-delay:${i * 80}ms">
    <div class="service-media">
      <img src="${s.img}" alt="${s.name}" loading="lazy" decoding="async">
      <span class="service-price-badge">وفّر ${fmt(s.oldPrice - s.price)} ج.م</span>
    </div>
    <div class="service-body">
      <h3><i class="fa-solid ${s.icon}" style="color:var(--rose);margin-left:8px"></i>${s.name}</h3>
      <p>${s.desc}</p>
      <div class="service-meta"><span><i class="fa-regular fa-clock"></i>${s.duration} دقيقة</span><span><i class="fa-solid fa-star"></i>الأكثر طلباً</span></div>
      <div class="service-foot">
        <span><span class="price">${fmt(s.price)} ج.م</span><del>${fmt(s.oldPrice)} ج.م</del></span>
        <button class="btn btn-primary book-btn" data-book="${s.id}">احجزي دلوقتي</button>
      </div>
    </div>
  </article>`).join('');

/* ---------- Render gallery + filter ---------- */
const galleryGrid = document.getElementById('galleryGrid');
function renderGallery(filter = 'all') {
  const list = filter === 'all' ? GALLERY : GALLERY.filter(g => g.cat === filter);
  galleryGrid.innerHTML = list.map((g, i) => `
    <figure class="g-item" style="animation-delay:${i * 70}ms">
      <img src="${g.img}" alt="${g.title}" loading="lazy" decoding="async">
      <figcaption class="g-caption">${g.title}</figcaption>
    </figure>`).join('');
}
renderGallery();

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.filter);
  });
});

/* ---------- Booking: populate + live summary ---------- */
const bkService = document.getElementById('bkService');
const bkSessions = document.getElementById('bkSessions');
const bkDate = document.getElementById('bkDate');
const timeSlotsBox = document.getElementById('timeSlots');

bkService.innerHTML = SERVICES.map(s => `<option value="${s.id}">${s.name} — ${fmt(s.price)} ج.م</option>`).join('');

const today = new Date(), pad = n => String(n).padStart(2, '0');
bkDate.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

let selectedTime = '';
['11:00', '12:00', '13:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'].forEach(t => {
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.className = 'time-chip';
  chip.textContent = t;
  chip.addEventListener('click', () => {
    timeSlotsBox.querySelectorAll('.time-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    selectedTime = t;
  });
  timeSlotsBox.appendChild(chip);
});

function calcBooking() {
  const svc = SERVICES.find(s => s.id === bkService.value) || SERVICES[0];
  const sessions = +bkSessions.value;
  const discountRate = sessions === 6 ? 0.2 : sessions === 3 ? 0.1 : 0;
  const total = Math.round(svc.price * sessions * (1 - discountRate));
  const oldTotal = svc.oldPrice * sessions;

  document.getElementById('sumName').textContent = svc.name;
  document.getElementById('sumSessions').textContent = sessions === 1 ? 'جلسة واحدة' : `${sessions} جلسات`;
  document.getElementById('sumDuration').textContent = `${svc.duration * sessions} دقيقة`;
  document.getElementById('sumOld').textContent = `${fmt(oldTotal)} ج.م`;
  document.getElementById('sumSaving').textContent = `${fmt(oldTotal - total)} ج.م`;
  document.getElementById('sumPrice').textContent = `${fmt(total)} ج.م`;

  if (window.gsap && !reduced) {
    gsap.fromTo('#sumPrice', { scale: 0.92, opacity: 0.5 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2)' });
  }
  return { svc, sessions, total, oldTotal };
}
bkService.addEventListener('change', calcBooking);
bkSessions.addEventListener('change', calcBooking);

function goToBooking(serviceId) {
  if (serviceId) bkService.value = serviceId;
  calcBooking();
  document.getElementById('booking').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}

servicesGrid.addEventListener('click', e => {
  const btn = e.target.closest('[data-book]');
  if (btn) goToBooking(btn.dataset.book);
});
document.querySelectorAll('.pack-btn').forEach(btn => {
  btn.addEventListener('click', () => goToBooking(btn.dataset.pack));
});

/* ---------- Booking submit -> WhatsApp ---------- */
document.getElementById('bookingForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('bkName').value.trim();
  const phone = document.getElementById('bkPhone').value.trim();
  const notes = document.getElementById('bkNotes').value.trim();
  const { svc, sessions, total } = calcBooking();

  if (!name) { toast('من فضلك اكتبي اسمك الأول', 'error'); return; }
  if (!/^01[0125][0-9]{8}$/.test(phone.replace(/\s/g, ''))) { toast('اكتبي رقم موبايل مصري صحيح (11 رقم)', 'error'); return; }
  if (!bkDate.value) { toast('اختاري تاريخ المعاد', 'error'); return; }
  if (!selectedTime) { toast('اختاري وقت من المواعيد المتاحة', 'error'); return; }

  const [y, m, d] = bkDate.value.split('-');
  const text =
`حجز جديد من موقع LUMINA
--------------------------
الخدمة: ${svc.name}
الجلسات: ${sessions}
التاريخ: ${d}/${m}/${y}
الوقت: ${selectedTime}
الإجمالي: ${fmt(total)} ج.م

بيانات العميلة:
الاسم: ${name}
الموبايل: ${phone}` + (notes ? `\nملاحظات: ${notes}` : '');

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  toast('تم تجهيز حجزك — أكملي التأكيد على واتساب');
});

/* ---------- Before / After drag ---------- */
const baBox = document.getElementById('baBox');
if (baBox) {
  const setPos = clientX => {
    const r = baBox.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100));
    baBox.style.setProperty('--pos', pct + '%');
  };
  baBox.addEventListener('pointerdown', e => { baBox.setPointerCapture(e.pointerId); setPos(e.clientX); });
  baBox.addEventListener('pointermove', e => { if (e.buttons) setPos(e.clientX); });
}

/* ---------- FAQ accordion ---------- */
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q');
  const ans = item.querySelector('.faq-a');
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(o => {
      o.classList.remove('open');
      o.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      o.querySelector('.faq-a').style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      ans.style.maxHeight = ans.scrollHeight + 'px';
    }
  });
});

/* ---------- Header, menu, progress, to-top ---------- */
const header = document.getElementById('header');
const progress = document.getElementById('scrollProgress');
const toTop = document.getElementById('toTop');
let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const doc = document.documentElement;
    const st = doc.scrollTop || document.body.scrollTop;
    header.classList.toggle('scrolled', st > 20);
    const max = doc.scrollHeight - doc.clientHeight;
    progress.style.transform = `scaleX(${max > 0 ? st / max : 0})`;
    toTop.classList.toggle('show', st > 600);
    ticking = false;
  });
}, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
function setMenu(open) {
  mobileMenu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  const icon = menuToggle.querySelector('i');
  if (icon) icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}
menuToggle.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
window.addEventListener('resize', () => { if (window.innerWidth > 992) setMenu(false); });

/* ---------- Counters ---------- */
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count, dur = 1600, t0 = performance.now();
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = fmt(target * p);
      if (p < 1) requestAnimationFrame(tick); else el.textContent = fmt(target);
    };
    reduced ? el.textContent = fmt(target) : requestAnimationFrame(tick);
    counterObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter').forEach(c => counterObs.observe(c));

/* ---------- GSAP reveals ---------- */
if (window.gsap && window.ScrollTrigger && !reduced) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.set('.reveal', { opacity: 0, y: 42 });
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%', once: true,
    onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.12, overwrite: true })
  });
}

/* ---------- Boot ---------- */
calcBooking();