/* ==========================================================================
   भगीरथ जन कल्याण रथ यात्रा — Interactive Prototype Logic
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Mobile Navigation Drawer ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-nav__link, .mobile-nav .btn');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  /* ---------- 2. Active Nav Link on Scroll ---------- */
  const navLinks = document.querySelectorAll('.nav-desktop .nav-link');
  const sections = document.querySelectorAll('main section[id], footer[id]');

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 130;
    let currentId = 'home';

    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('is-active', href === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------- 3. Interactive Yatra Route State Filter ---------- */
  const filterPills = document.querySelectorAll('.filter-pill');
  const routeCards = document.querySelectorAll('.route-card');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const selectedState = pill.getAttribute('data-state');

      filterPills.forEach((btn) => {
        const active = btn === pill;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      routeCards.forEach((card) => {
        const cardState = card.getAttribute('data-state');
        const shouldShow = selectedState === 'all' || cardState === selectedState;
        card.hidden = !shouldShow;
      });
    });
  });

  /* ---------- 4. Media Gallery Tabs (Photo vs Video) ---------- */
  const galleryTabs = document.querySelectorAll('.gallery-tab');
  const galleryPanels = {
    photos: document.getElementById('panel-photos'),
    videos: document.getElementById('panel-videos'),
  };

  galleryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');

      galleryTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      Object.entries(galleryPanels).forEach(([key, panel]) => {
        if (!panel) return;
        const isTarget = key === target;
        panel.hidden = !isTarget;
        panel.classList.toggle('is-active', isTarget);
      });
    });
  });

  /* ---------- 5. Photo Gallery Lightbox ---------- */
  const photoCards = document.querySelectorAll('.photo-card');
  const photoLightbox = document.getElementById('photoLightbox');
  const lightboxMedia = document.getElementById('lightboxMedia');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightbox = document.getElementById('closeLightbox');

  const closeLightboxModal = () => {
    if (!photoLightbox) return;
    photoLightbox.hidden = true;
    lightboxMedia.innerHTML = '';
  };

  photoCards.forEach((card) => {
    card.addEventListener('click', () => {
      if (!photoLightbox || !lightboxMedia || !lightboxCaption) return;
      const mediaNode = card.querySelector('.photo-card__media');
      const captionText = card.getAttribute('data-caption') || '';
      lightboxMedia.innerHTML = mediaNode ? mediaNode.innerHTML : '';
      lightboxCaption.textContent = captionText;
      photoLightbox.hidden = false;
    });
  });

  if (closeLightbox) {
    closeLightbox.addEventListener('click', closeLightboxModal);
  }
  if (photoLightbox) {
    photoLightbox.addEventListener('click', (e) => {
      if (e.target === photoLightbox) closeLightboxModal();
    });
  }

  /* ---------- 6. Membership Form & Digital Member Card ---------- */
  const membershipForm = document.getElementById('membershipForm');
  const memberModal = document.getElementById('memberModal');
  const closeModalBtn = document.getElementById('closeModal');
  const downloadCardBtn = document.getElementById('downloadCardBtn');
  const printCardBtn = document.getElementById('printCardBtn');

  const fields = {
    fullName: document.getElementById('fullName'),
    mobile: document.getElementById('mobileNumber'),
    state: document.getElementById('stateSelect'),
    district: document.getElementById('districtInput'),
    block: document.getElementById('blockInput'),
  };

  const errors = {
    fullName: document.getElementById('errFullName'),
    mobile: document.getElementById('errMobile'),
    state: document.getElementById('errState'),
    district: document.getElementById('errDistrict'),
    block: document.getElementById('errBlock'),
  };

  const cardEls = {
    initials: document.getElementById('cardInitials'),
    name: document.getElementById('cardName'),
    district: document.getElementById('cardDistrict'),
    block: document.getElementById('cardBlock'),
    state: document.getElementById('cardState'),
    memberId: document.getElementById('cardMemberId'),
    date: document.getElementById('cardDate'),
  };

  let latestMemberData = null;

  // Allow only digits in mobile input
  if (fields.mobile) {
    fields.mobile.addEventListener('input', () => {
      fields.mobile.value = fields.mobile.value.replace(/\D/g, '').slice(0, 10);
    });
  }

  const clearErrors = () => {
    Object.values(errors).forEach((el) => {
      if (el) el.textContent = '';
    });
  };

  const validateForm = () => {
    clearErrors();
    let valid = true;

    const fullName = fields.fullName.value.trim();
    const mobile = fields.mobile.value.trim();
    const state = fields.state.value.trim();
    const district = fields.district.value.trim();
    const block = fields.block.value.trim();

    if (fullName.length < 2) {
      errors.fullName.textContent = 'कृपया अपना पूरा नाम दर्ज करें।';
      valid = false;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      errors.mobile.textContent = 'कृपया 10 अंकों का सही मोबाइल / WhatsApp नंबर दर्ज करें।';
      valid = false;
    }

    if (!state) {
      errors.state.textContent = 'कृपया अपने राज्य का चयन करें।';
      valid = false;
    }

    if (district.length < 2) {
      errors.district.textContent = 'कृपया अपने जिले का नाम लिखें।';
      valid = false;
    }

    if (block.length < 2) {
      errors.block.textContent = 'कृपया अपने प्रखंड का नाम लिखें।';
      valid = false;
    }

    return valid ? { fullName, mobile, state, district, block } : null;
  };

  const generateMemberId = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `BJRY-2026-${randomNum}`;
  };

  const formatToday = () => {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  };

  const openMemberModal = (member) => {
    latestMemberData = member;
    cardEls.initials.textContent = member.fullName.charAt(0).toUpperCase();
    cardEls.name.textContent = member.fullName;
    cardEls.district.textContent = member.district;
    cardEls.block.textContent = member.block;
    cardEls.state.textContent = member.state;
    cardEls.memberId.textContent = member.memberId;
    cardEls.date.textContent = member.date;

    memberModal.hidden = false;
  };

  const closeMemberModal = () => {
    memberModal.hidden = true;
  };

  if (membershipForm) {
    membershipForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = validateForm();
      if (!data) return;

      const memberRecord = {
        ...data,
        memberId: generateMemberId(),
        date: formatToday(),
      };

      openMemberModal(memberRecord);
      membershipForm.reset();
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeMemberModal);
  }
  if (memberModal) {
    memberModal.addEventListener('click', (e) => {
      if (e.target === memberModal) closeMemberModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (memberModal && !memberModal.hidden) closeMemberModal();
      if (photoLightbox && !photoLightbox.hidden) closeLightboxModal();
    }
  });

  if (printCardBtn) {
    printCardBtn.addEventListener('click', () => {
      window.print();
    });
  }

  /* ---------- 7. Canvas PNG Export for Digital Member Card ---------- */
  const drawAndDownloadMemberCard = (member) => {
    if (!member) return;
    const canvas = document.createElement('canvas');
    const width = 920;
    const height = 560;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Cream card background
    ctx.fillStyle = '#FFF8F0';
    ctx.fillRect(0, 0, width, height);

    // Outer Royal Gold border
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // Header gradient bar
    const headerGrad = ctx.createLinearGradient(0, 0, width, 0);
    headerGrad.addColorStop(0, '#8C2D00');
    headerGrad.addColorStop(1, '#FF6B00');
    ctx.fillStyle = headerGrad;
    ctx.fillRect(15, 15, width - 30, 118);

    // Header bottom gold rule
    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(15, 130, width - 30, 5);

    // Emblem circle
    ctx.beginPath();
    ctx.arc(82, 74, 34, 0, Math.PI * 2);
    ctx.fillStyle = '#D4AF37';
    ctx.fill();
    ctx.fillStyle = '#3E1400';
    ctx.font = 'bold 34px "Noto Sans Devanagari", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ॐ', 82, 75);

    // Organization title
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 30px "Noto Sans Devanagari", sans-serif';
    ctx.fillText('भगीरथ जन कल्याण रथ यात्रा', 136, 62);

    ctx.fillStyle = '#F4DC8A';
    ctx.font = '600 18px "Poppins", "Noto Sans Devanagari", sans-serif';
    ctx.fillText('सदस्यता प्रमाण पत्र  |  DIGITAL MEMBER CARD', 136, 98);

    // Verified pill
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.fillRect(745, 50, 130, 40);
    ctx.strokeStyle = '#F4DC8A';
    ctx.lineWidth = 2;
    ctx.strokeRect(745, 50, 130, 40);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = 'bold 18px "Noto Sans Devanagari", sans-serif';
    ctx.fillText('सत्यापित सदस्य', 810, 71);

    // Avatar box with initial
    const avGrad = ctx.createLinearGradient(54, 180, 184, 310);
    avGrad.addColorStop(0, '#FF6B00');
    avGrad.addColorStop(1, '#D4AF37');
    ctx.fillStyle = avGrad;
    ctx.fillRect(54, 182, 132, 146);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.strokeRect(54, 182, 132, 146);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 64px "Noto Sans Devanagari", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(member.fullName.charAt(0), 120, 258);

    // Member Details
    ctx.textAlign = 'left';
    ctx.fillStyle = '#5C4B3E';
    ctx.font = '600 17px "Noto Sans Devanagari", sans-serif';
    ctx.fillText('सदस्य का नाम', 222, 198);

    ctx.fillStyle = '#8C2D00';
    ctx.font = 'bold 32px "Noto Sans Devanagari", sans-serif';
    ctx.fillText(member.fullName, 222, 234);

    // Grid Info
    const drawField = (label, value, x, y, color = '#1F1610') => {
      ctx.fillStyle = '#5C4B3E';
      ctx.font = '600 16px "Noto Sans Devanagari", sans-serif';
      ctx.fillText(label, x, y);
      ctx.fillStyle = color;
      ctx.font = 'bold 22px "Noto Sans Devanagari", "Poppins", sans-serif';
      ctx.fillText(value, x, y + 30);
    };

    drawField('जिला', member.district, 222, 286);
    drawField('प्रखंड', member.block, 540, 286);
    drawField('राज्य', member.state, 222, 362);
    drawField('सदस्य क्रमांक', member.memberId, 540, 362, '#D95500');

    // Footer Strip
    ctx.fillStyle = 'rgba(212, 175, 55, 0.22)';
    ctx.fillRect(15, 444, width - 30, 100);
    ctx.fillStyle = '#8C2D00';
    ctx.font = 'bold 19px "Noto Sans Devanagari", sans-serif';
    ctx.fillText('“संगठित समाज ही सशक्त समाज का निर्माण करता है।”', 42, 482);

    ctx.fillStyle = '#5C4B3E';
    ctx.font = '600 16px "Noto Sans Devanagari", sans-serif';
    ctx.fillText('माननीय हरीश चौहान महतो जी — राष्ट्रीय अध्यक्ष एवं संयोजक', 42, 514);

    ctx.textAlign = 'right';
    ctx.font = '600 16px "Poppins", sans-serif';
    ctx.fillText(`जारी तिथि: ${member.date}`, width - 42, 514);

    // Trigger Download
    const link = document.createElement('a');
    link.download = `Bhagirath-Member-Card-${member.memberId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  if (downloadCardBtn) {
    downloadCardBtn.addEventListener('click', () => {
      drawAndDownloadMemberCard(latestMemberData);
    });
  }
})();
