/* ==========================================================================
   ট্রাইব ও এডভেঞ্চার — TOA | Editorial Documentary Motion & Interactivity
   Bug-Fixed, Mobile-Responsive & ScrollTrigger-Safe Edition
   ========================================================================== */

const VIDEOS = [
  {
    id: 'MpOEYzXwXzM',
    title: 'মানুষ কি সত্যিই অমর হতে চলেছে? সুইজারল্যান্ডের গোপন ল্যাবের অন্দরমহল',
    category: 'science',
    categoryLabel: 'বিজ্ঞান ও রহস্য',
    date: 'ডিসেম্বর ২০২৬'
  },
  {
    id: '3kuTXfiILFM',
    title: 'সেলজুক সাম্রাজ্যের উত্থান থেকে পতন — এভাবে আগে দেখেননি কেউ!',
    category: 'history',
    categoryLabel: 'অজানা ইতিহাস',
    date: 'নভেম্বর ২০২৬'
  },
  {
    id: 'tlRvJI_ivj4',
    title: 'পোশাক কী জিনিস তারা জানে না! অ্যামাজনে কঠিন জঙ্গল জীবন — ইয়ানোমামি উপজাতি',
    category: 'tribe',
    categoryLabel: 'আদিবাসী ও ট্রাইব',
    date: 'নভেম্বর ২০২৬'
  },
  {
    id: 'p6zX22z69X0',
    title: 'সোনার লোভে খনির ১০০০ ফিট গভীরে আটকে পড়ে ৭ গ্রামবাসী! লাওসের ভয়াবহ গুহা দুর্ঘটনা',
    category: 'adventure',
    categoryLabel: 'অ্যাডভেঞ্চার ও অভিযান',
    date: 'অক্টোবর ২০২৬'
  },
  {
    id: '_oBHnw8oqiU',
    title: 'কেন শেরপাদের ছাড়া মাউন্ট এভারেস্ট জয় সম্ভব না? হিমালয়ে শেরপাদের জীবন',
    category: 'tribe',
    categoryLabel: 'আদিবাসী ও ট্রাইব',
    date: 'অক্টোবর ২০২৬'
  },
  {
    id: 'nIq2IRZxB1U',
    title: 'মেসোপটেমিয়া সভ্যতার উত্থান থেকে পতনঃ এভাবে আগে দেখেননি কেউ',
    category: 'history',
    categoryLabel: 'অজানা ইতিহাস',
    date: 'অক্টোবর ২০২৬'
  },
  {
    id: 'MgL1OXpTcao',
    title: 'পুরুষ ছাড়া বাচ্চা কিভাবে এলো মাঝ সমুদ্রে? ট্রোমেলিন দ্বীপের অবিশ্বাস্য রহস্য',
    category: 'adventure',
    categoryLabel: 'অ্যাডভেঞ্চার ও অভিযান',
    date: 'সেপ্টেম্বর ২০২৬'
  },
  {
    id: 'p0JfTozpX9M',
    title: 'কি আছে ইরানের গোপন নিউক্লিয়ার পাহাড়ে? কেন আমেরিকা এটি কখনোই ভাঙতে পারবে না?',
    category: 'science',
    categoryLabel: 'বিজ্ঞান ও রহস্য',
    date: 'নভেম্বর ২০২৬'
  },
  {
    id: 'y9ns2RrJbBk',
    title: 'ইতালিয়ান-আমেরিকান মাফিয়াদের উত্থান ও গোপন ইতিহাস',
    category: 'history',
    categoryLabel: 'অজানা ইতিহাস',
    date: 'অক্টোবর ২০২৬'
  }
];

const EXPEDITIONS = {
  amazon: {
    id: 'tlRvJI_ivj4',
    coord: "অ্যামাজন বেসিন • ৩°০৬' উঃ, ৬৪°০০' পঃ",
    title: 'পোশাক কী জিনিস তারা জানে না! অ্যামাজনে কঠিন জঙ্গল জীবন — ইয়ানোমামি উপজাতি',
    desc: 'দক্ষিণ আমেরিকার গভীর অ্যামাজন অরণ্যে বসবাসকারী প্রাচীন ইয়ানোমামি উপজাতির অজানা জীবনধারা, সংগ্রাম ও সংস্কৃতির এক অনন্য ডকুমেন্টারি।'
  },
  himalaya: {
    id: '_oBHnw8oqiU',
    coord: "খুম্বু অঞ্চল, নেপাল • ২৭°৫৯' উঃ, ৮৬°৫৫' পূঃ",
    title: 'কেন শেরপাদের ছাড়া মাউন্ট এভারেস্ট জয় সম্ভব না? হিমালয়ে শেরপাদের জীবন',
    desc: 'পৃথিবীর সর্বোচ্চ শৃঙ্গ মাউন্ট এভারেস্টের বরফঢাকা পথে শেরপাদের অবিশ্বাস্য সাহস, শারীরিক সক্ষমতা ও জীবনযুদ্ধের গল্প।'
  },
  mesopotamia: {
    id: 'nIq2IRZxB1U',
    coord: "তাইগ্রিস-ইউফ্রেটিস উপত্যকা • ৩২°৩২' উঃ, ৪৪°২৫' পূঃ",
    title: 'মেসোপটেমিয়া সভ্যতার উত্থান থেকে পতনঃ এভাবে আগে দেখেননি কেউ',
    desc: 'মানব ইতিহাসের প্রথম নগর সভ্যতা মেসোপটেমিয়ার বিস্ময়কর উদ্ভাবন, সাম্রাজ্য বিস্তার এবং পতনের পূর্ণাঙ্গ ইতিহাস।'
  },
  switzerland: {
    id: 'MpOEYzXwXzM',
    coord: "সুইজারল্যান্ড, ইউরোপ • ৪৬°৪৯' উঃ, ৮°১৩' পূঃ",
    title: 'মানুষ কি সত্যিই অমর হতে চলেছে? সুইজারল্যান্ডের গোপন ল্যাবের অন্দরমহল',
    desc: 'আধুনিক ক্রায়োনিক্স প্রযুক্তি এবং সুইজারল্যান্ডের গোপন গবেষণাগারে মানুষকে ভবিষ্যতের জন্য সংরক্ষণের চাঞ্চল্যকর বিজ্ঞান।'
  },
  laos: {
    id: 'p6zX22z69X0',
    coord: "দক্ষিণ-পূর্ব এশিয়া • ১৯°৫১' উঃ, ১০২°২৯' পূঃ",
    title: 'সোনার লোভে খনির ১০০০ ফিট গভীরে আটকে পড়ে ৭ গ্রামবাসী! লাওসের ভয়াবহ গুহা দুর্ঘটনা',
    desc: 'মাটির নিচে ১০০০ ফিট গভীরে অন্ধকার গুহায় আটকে পড়া মানুষদের শ্বাসরুদ্ধকর টিকে থাকার লড়াই এবং উদ্ধার অভিযানের বাস্তব ঘটনা।'
  },
  tromelin: {
    id: 'MgL1OXpTcao',
    coord: "ভারত মহাসাগর • ১৫°৫৩' দঃ, ৫৪°৩১' পূঃ",
    title: 'পুরুষ ছাড়া বাচ্চা কিভাবে এলো মাঝ সমুদ্রে? ট্রোমেলিন দ্বীপের অবিশ্বাস্য রহস্য',
    desc: 'ভারত মহাসাগরের জনমানবহীন এক ক্ষুদ্র দ্বীপে জাহাজডুবির পর ১৫ বছর টিকে থাকার অবিশ্বাস্য এবং রহস্যময় ইতিহাস।'
  }
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
const hasGSAP = typeof window.gsap !== 'undefined';

function toBengaliIndex(n) {
  const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(n)
    .padStart(2, '0')
    .replace(/\d/g, (d) => digits[Number(d)]);
}

/* ==========================================================================
   Smart HD YouTube Thumbnail Guard (Fixes 120x90 placeholder & black bars)
   ========================================================================== */
function bindThumbGuard(img) {
  if (!img || img.dataset.guardBound === 'true') return;
  img.dataset.guardBound = 'true';

  const applyFallback = () => {
    const fb = img.dataset.fallback;
    if (fb && img.src !== fb) {
      img.src = fb;
    }
  };

  img.addEventListener('error', applyFallback);
  img.addEventListener('load', () => {
    // YouTube serves a 120x90 grey image with HTTP 404/200 when maxresdefault is unavailable
    if (img.naturalWidth <= 120) {
      applyFallback();
    }
  });

  if (img.complete && img.naturalWidth <= 120) {
    applyFallback();
  }
}

/* ==========================================================================
   1. Smooth Scroll (Desktop Lenis + Native Crisp Touch Scroll on Mobile)
   ========================================================================== */
let lenis = null;

function initSmoothScroll() {
  const header = document.getElementById('siteHeader');
  const navSectionLinks = document.querySelectorAll('.site-nav a[data-section]');
  const trackedSections = Array.from(navSectionLinks)
    .map((a) => document.getElementById(a.dataset.section))
    .filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 40);

    // Highlight active section link in desktop navbar
    let activeId = '';
    const offset = y + 200;
    for (const sec of trackedSections) {
      if (offset >= sec.offsetTop) {
        activeId = sec.id;
      }
    }
    navSectionLinks.forEach((a) => {
      a.classList.toggle('is-active', a.dataset.section === activeId);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Keep native smooth touch momentum on mobile/touch devices; run Lenis on desktop wheel
  if (!reduceMotion && !isCoarsePointer && typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.92
    });

    if (hasGSAP && typeof window.ScrollTrigger !== 'undefined') {
      lenis.on('scroll', () => {
        window.ScrollTrigger.update();
        onScroll();
      });
      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        onScroll();
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  // Smooth anchor scrolling (works seamlessly on both Lenis desktop & native mobile)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      closeMobileNav();

      if (lenis) {
        lenis.scrollTo(target, { offset: -64, duration: 1.1 });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });
  });
}

/* ==========================================================================
   2. Restrained Editorial GSAP Choreography (Mobile-Safe!)
   ========================================================================== */
function initMotion() {
  if (!hasGSAP || reduceMotion) return;

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    // Prevents sudden layout jumps when mobile browser address bars collapse/expand
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  // Hero Opening Choreography
  const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  heroTl
    .fromTo('.hero-still', { scale: 1.1 }, { scale: 1.02, duration: 1.6, ease: 'power3.out' }, 0)
    .fromTo(
      '.hero-line',
      { yPercent: 108, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.95, stagger: 0.11 },
      0.12
    )
    .fromTo(
      '.hero-fade',
      { y: 22, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.09, clearProps: 'transform' },
      0.4
    );

  if (!ScrollTrigger) return;

  // Background Parallax on Desktop only (avoids mobile address-bar jitter/gaps)
  if (!isCoarsePointer) {
    gsap.to('[data-parallax-bg]', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.9
      }
    });
  }

  // Archival Clip-Path Reveal for Featured Film Frame
  gsap.utils.toArray('[data-clip-reveal]').forEach((fig) => {
    const img = fig.querySelector('img');
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: fig,
        start: 'top 88%',
        once: true
      }
    });

    tl.fromTo(
      fig,
      { clipPath: 'inset(0 0 100% 0)' },
      { clipPath: 'inset(0 0 0% 0)', duration: 1.05, ease: 'power4.out', clearProps: 'clipPath' }
    );
    if (img) {
      tl.fromTo(img, { scale: 1.1 }, { scale: 1, duration: 1.2, ease: 'power4.out', clearProps: 'transform' }, 0);
    }
  });

  // Clean Section Scroll Reveals
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 24, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true
        }
      }
    );
  });

  // Subtle Magnetic Pull on Primary CTAs (Desktop Only)
  if (!isCoarsePointer) {
    gsap.utils.toArray('[data-magnetic]').forEach((el) => {
      const strength = Number(el.dataset.magnetic || 0.16);
      const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        xTo((e.clientX - rect.left - rect.width / 2) * strength);
        yTo((e.clientY - rect.top - rect.height / 2) * strength);
      });

      el.addEventListener('pointerleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }
}

/* ==========================================================================
   3. Archival Parchment Documentary Catalogue + ScrollTrigger-Safe Filtering
   ========================================================================== */
const catalogueGrid = document.getElementById('catalogueGrid');

function renderCatalogue(filter = 'all', animate = true) {
  const list = filter === 'all' ? VIDEOS : VIDEOS.filter((v) => v.category === filter);

  catalogueGrid.innerHTML = list
    .map((video, index) => {
      const isLead = filter === 'all' && index === 0;
      const safeTitle = video.title.replace(/"/g, '&quot;');

      return `
        <article
          class="catalogue-item ${isLead ? 'is-lead' : ''}"
          data-play-video="${video.id}"
          data-video-title="${safeTitle}"
          tabindex="0"
          role="button"
          aria-label="${safeTitle} — ভিডিও দেখুন"
        >
          <div class="catalogue-thumb">
            <img
              src="https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg"
              data-fallback="https://i.ytimg.com/vi/${video.id}/hqdefault.jpg"
              alt="${safeTitle}"
              class="yt-thumb"
              loading="lazy"
            />
            <span class="catalogue-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 6.5v11l9-5.5-9-5.5z" /></svg>
            </span>
          </div>
          <div class="catalogue-meta">
            <span class="catalogue-idx">${toBengaliIndex(index + 1)}</span>
            <span>${video.categoryLabel} • ${video.date}</span>
          </div>
          <h3 class="catalogue-title">${video.title}</h3>
        </article>
      `;
    })
    .join('');

  catalogueGrid.querySelectorAll('.yt-thumb').forEach(bindThumbGuard);

  if (animate && hasGSAP && !reduceMotion) {
    window.gsap.fromTo(
      catalogueGrid.querySelectorAll('.catalogue-item'),
      { y: 20, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility'
      }
    );
  }

  // CRITICAL BUG FIX: Recalculate ScrollTrigger positions for sections below when grid height changes!
  if (hasGSAP && typeof window.ScrollTrigger !== 'undefined') {
    requestAnimationFrame(() => window.ScrollTrigger.refresh());
  }
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    renderCatalogue(btn.dataset.filter, true);
  });
});

/* ==========================================================================
   4. Interactive World Expedition Index (Mobile-Aware Viewer Sync)
   ========================================================================== */
const viewerImg = document.getElementById('viewerImg');
const viewerCoord = document.getElementById('viewerCoord');
const viewerTitle = document.getElementById('viewerTitle');
const viewerDesc = document.getElementById('viewerDesc');
const viewerFrame = document.getElementById('viewerFrame');
const viewerWatchBtn = document.getElementById('viewerWatchBtn');
const viewerCopy = document.getElementById('viewerCopy');
const expeditionViewer = document.getElementById('expeditionViewer');

let activeExpeditionKey = 'amazon';

function setExpedition(key, triggeredByClick = false) {
  if (!EXPEDITIONS[key]) return;
  const isSame = key === activeExpeditionKey;
  activeExpeditionKey = key;
  const data = EXPEDITIONS[key];

  document.querySelectorAll('.exp-row').forEach((row) => {
    const active = row.dataset.loc === key;
    row.classList.toggle('active', active);
    row.setAttribute('aria-pressed', String(active));
  });

  // On mobile, if user taps a row and the preview viewer above is partially scrolled away, glide viewer into view
  if (triggeredByClick && window.innerWidth <= 960 && expeditionViewer) {
    const rect = expeditionViewer.getBoundingClientRect();
    if (rect.top < 76) {
      const targetTop = rect.top + window.scrollY - 82;
      window.scrollTo({ top: targetTop, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  if (isSame) return;

  const updateDom = () => {
    viewerImg.dataset.guardBound = 'false';
    viewerImg.dataset.fallback = `https://i.ytimg.com/vi/${data.id}/hqdefault.jpg`;
    viewerImg.src = `https://i.ytimg.com/vi/${data.id}/maxresdefault.jpg`;
    viewerImg.alt = data.title;
    bindThumbGuard(viewerImg);

    viewerCoord.textContent = data.coord;
    viewerTitle.textContent = data.title;
    viewerDesc.textContent = data.desc;
    viewerFrame.dataset.playVideo = data.id;
    viewerFrame.dataset.videoTitle = data.title;
    viewerWatchBtn.dataset.playVideo = data.id;
    viewerWatchBtn.dataset.videoTitle = data.title;
  };

  if (hasGSAP && !reduceMotion) {
    window.gsap.killTweensOf([viewerImg, viewerCopy]);
    window.gsap.to([viewerImg, viewerCopy], {
      autoAlpha: 0,
      duration: 0.16,
      ease: 'power2.in',
      onComplete: () => {
        updateDom();
        window.gsap.fromTo(
          viewerImg,
          { autoAlpha: 0, scale: 1.06 },
          { autoAlpha: 1, scale: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform' }
        );
        window.gsap.fromTo(
          viewerCopy,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform' }
        );
      }
    });
  } else {
    updateDom();
  }
}

document.querySelectorAll('.exp-row').forEach((row) => {
  row.addEventListener('click', () => setExpedition(row.dataset.loc, true));
  if (!isCoarsePointer) {
    row.addEventListener('pointerenter', () => setExpedition(row.dataset.loc, false));
  }
});

/* ==========================================================================
   5. Cinema Lightbox Video Player (Mouse + Touch + Keyboard Accessible)
   ========================================================================== */
const videoModal = document.getElementById('videoModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalDialog = document.getElementById('modalDialog');
const modalClose = document.getElementById('modalClose');
const modalIframe = document.getElementById('modalIframe');
const modalTitle = document.getElementById('modalTitle');
const modalYoutubeLink = document.getElementById('modalYoutubeLink');

let lastFocusedElement = null;

function openVideoModal(videoId, title) {
  lastFocusedElement = document.activeElement;
  modalTitle.textContent = title || 'ট্রাইব ও এডভেঞ্চার — TOA';
  modalIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  modalYoutubeLink.href = `https://www.youtube.com/watch?v=${videoId}`;

  videoModal.classList.add('open');
  videoModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  if (lenis) lenis.stop();

  modalClose.focus({ preventScroll: true });

  if (hasGSAP && !reduceMotion) {
    window.gsap.fromTo(modalBackdrop, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.28 });
    window.gsap.fromTo(
      modalDialog,
      { y: 16, scale: 0.96, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, duration: 0.4, ease: 'power3.out' }
    );
  }
}

function closeVideoModal() {
  const cleanup = () => {
    videoModal.classList.remove('open');
    videoModal.setAttribute('aria-hidden', 'true');
    modalIframe.src = '';
    document.body.classList.remove('modal-open');
    if (lenis) lenis.start();
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus({ preventScroll: true });
    }
  };

  if (hasGSAP && !reduceMotion) {
    window.gsap.to(modalDialog, { y: 12, scale: 0.97, autoAlpha: 0, duration: 0.2, ease: 'power2.in' });
    window.gsap.to(modalBackdrop, { autoAlpha: 0, duration: 0.22, onComplete: cleanup });
  } else {
    cleanup();
  }
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-play-video]');
  if (trigger) {
    openVideoModal(trigger.dataset.playVideo, trigger.dataset.videoTitle);
  }
});

// Keyboard accessibility for [role="button"][data-play-video]
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (videoModal.classList.contains('open')) closeVideoModal();
    if (siteNav.classList.contains('open')) closeMobileNav();
  }

  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-play-video][role="button"]')) {
    e.preventDefault();
    openVideoModal(e.target.dataset.playVideo, e.target.dataset.videoTitle);
  }
});

modalClose.addEventListener('click', closeVideoModal);
modalBackdrop.addEventListener('click', closeVideoModal);

/* ==========================================================================
   6. Full-Screen Mobile Navigation Drawer & Editorial Proposal Form
   ========================================================================== */
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

function openMobileNav() {
  siteNav.classList.add('open');
  navToggle.classList.add('is-open');
  navToggle.setAttribute('aria-expanded', 'true');
  navToggle.setAttribute('aria-label', 'মেনু বন্ধ করুন');
  document.body.classList.add('nav-open');
  if (lenis) lenis.stop();
}

function closeMobileNav() {
  if (!siteNav.classList.contains('open')) return;
  siteNav.classList.remove('open');
  navToggle.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'মেনু খুলুন');
  document.body.classList.remove('nav-open');
  if (lenis) lenis.start();
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 960 && siteNav.classList.contains('open')) {
    closeMobileNav();
  }
});

navToggle.addEventListener('click', () => {
  if (siteNav.classList.contains('open')) {
    closeMobileNav();
  } else {
    openMobileNav();
  }
});

const suggestForm = document.getElementById('suggestForm');
const formFeedback = document.getElementById('formFeedback');

suggestForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('viewerName').value.trim();
  const category = document.getElementById('topicCategory').value;
  formFeedback.textContent = `ধন্যবাদ ${name}। "${category}" বিভাগে আপনার প্রস্তাবনাটি সংরক্ষিত হয়েছে।`;
  suggestForm.reset();
});

/* ==========================================================================
   7. Init
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.yt-thumb').forEach(bindThumbGuard);
  renderCatalogue('all', false);
  initSmoothScroll();
  initMotion();
});

window.addEventListener('load', () => {
  if (hasGSAP && typeof window.ScrollTrigger !== 'undefined') {
    window.ScrollTrigger.refresh();
  }
});
