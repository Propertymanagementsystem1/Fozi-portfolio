document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  /* ===========================
     Navigation & Smooth Scroll
     =========================== */
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleNavMenu = () => {
    navMenu?.classList.toggle('nav-menu-open');
    hamburger?.classList.toggle('is-active');
    body.classList.toggle('menu-open');
  };

  hamburger?.addEventListener('click', toggleNavMenu);

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href')?.slice(1);
      const targetSection = targetId ? document.getElementById(targetId) : null;

      if (targetSection) {
        event.preventDefault();
        targetSection.scrollIntoView({ behavior: 'smooth' });
        navMenu?.classList.remove('nav-menu-open');
        hamburger?.classList.remove('is-active');
        body.classList.remove('menu-open');
      }
    });
  });

  const sections = Array.from(document.querySelectorAll('section[id]'));

  const setActiveNavLink = () => {
    const scrollPosition = window.scrollY + window.innerHeight / 3;

    let activeId = sections[0]?.id ?? '';

    for (const section of sections) {
      const { top } = section.getBoundingClientRect();
      const offsetTop = window.scrollY + top;
      if (scrollPosition >= offsetTop) {
        activeId = section.id;
      } else {
        break;
      }
    }

    navLinks.forEach((link) => {
      const linkId = link.getAttribute('href')?.slice(1);
      if (linkId === activeId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        setActiveNavLink();
        ticking = false;
      });
      ticking = true;
    }
  });
  setActiveNavLink();

  /* ===========================
     Projects PDF Viewer
     =========================== */
  const projectLinks = document.querySelectorAll('.project-link[data-pdf]');
  const pdfModal = document.getElementById('pdfModal');
  const pdfFrame = document.getElementById('pdfFrame');
  const pdfDownloadLink = document.getElementById('pdfDownloadLink');
  const pdfCloseButton = document.getElementById('pdfClose');

  const openPdfModal = (pdfUrl, projectTitle = 'Project Preview') => {
    if (!pdfModal || !pdfFrame) return;

    pdfFrame.src = `${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`;

    if (pdfDownloadLink) {
      pdfDownloadLink.href = pdfUrl;
    }

    const modalTitle = document.getElementById('pdfModalTitle');
    if (modalTitle) {
      modalTitle.textContent = projectTitle;
    }

    pdfModal.classList.add('is-visible');
    pdfModal.setAttribute('aria-hidden', 'false');
    body.classList.add('modal-open');
  };

  const closePdfModal = () => {
    if (!pdfModal || !pdfFrame) return;

    pdfModal.classList.remove('is-visible');
    pdfModal.setAttribute('aria-hidden', 'true');
    body.classList.remove('modal-open');
    pdfFrame.src = '';
  };

  projectLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const pdfUrl = link.dataset.pdf;
      if (!pdfUrl) {
        return;
      }

      event.preventDefault();
      
      // Check if file is DOCX - browsers can't display DOCX, so download it
      if (pdfUrl.toLowerCase().endsWith('.docx')) {
        // Create a temporary download link for DOCX files
        const downloadLink = document.createElement('a');
        downloadLink.href = pdfUrl;
        downloadLink.download = pdfUrl.split('/').pop();
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        return;
      }

      // For PDF files, open in modal
      const projectTitle =
        link.closest('.project-card')?.querySelector('h3')?.textContent?.trim() ||
        'Project Preview';

      openPdfModal(pdfUrl, projectTitle);
    });
  });

  pdfCloseButton?.addEventListener('click', closePdfModal);

  pdfModal?.addEventListener('click', (event) => {
    if (event.target === pdfModal) {
      closePdfModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && pdfModal?.classList.contains('is-visible')) {
      closePdfModal();
    }
  });

  /* ===========================
     Contact Form Feedback
     =========================== */
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);

    const hasEmptyField = Array.from(formData.values()).some((value) => {
      if (typeof value === 'string') {
        return value.trim() === '';
      }
      return !value;
    });

    if (hasEmptyField) {
      if (formMessage) {
        formMessage.textContent = 'Please fill in all fields before submitting.';
        formMessage.className = 'form-message error';
      }
      return;
    }

    if (formMessage) {
      formMessage.textContent = 'Thank you! Your message has been received.';
      formMessage.className = 'form-message success';
    }

    contactForm.reset();
  });
});

