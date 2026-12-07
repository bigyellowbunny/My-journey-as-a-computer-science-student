// LESTER'S JOURNAL — shared interactions
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");

  // Mobile navigation
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      menuToggle.classList.toggle("is-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    siteNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        menuToggle.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // Dynamic reveal animation. Content remains visible if reduced motion is preferred.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Reading progress indicator
  const progressBar = document.getElementById("progress-bar");
  let ticking = false;
  const updateProgress = () => {
    if (!progressBar) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });
  updateProgress();

  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Subtle pointer parallax on the hero image for devices with a fine pointer.
  const heroVisual = document.querySelector(".hero-visual");
  const heroPhoto = document.querySelector(".hero-photo");
  if (heroVisual && heroPhoto && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    heroVisual.addEventListener("pointermove", event => {
      const bounds = heroVisual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      heroPhoto.style.transform = `perspective(900px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg)`;
    });
    heroVisual.addEventListener("pointerleave", () => {
      heroPhoto.style.transform = "";
    });
  }

  // Expandable site photos
  const photoDialog = document.getElementById("photo-dialog");
  const photoDialogImage = document.getElementById("photo-dialog-image");
  const photoDialogClose = document.getElementById("photo-dialog-close");

  if (photoDialog && photoDialogImage && photoDialogClose) {
    document.querySelectorAll(".photo-expand").forEach(button => {
      button.addEventListener("click", () => {
        const image = button.querySelector("img");
        if (!image) return;
        photoDialogImage.src = image.currentSrc || image.src;
        photoDialogImage.alt = image.alt;
        photoDialog.showModal();
        document.body.classList.add("photo-dialog-open");
        photoDialogClose.focus();
      });
    });

    const closePhotoDialog = () => {
      if (photoDialog.open) photoDialog.close();
    };

    photoDialogClose.addEventListener("click", closePhotoDialog);
    photoDialog.addEventListener("click", event => {
      if (event.target === photoDialog) closePhotoDialog();
    });
    photoDialog.addEventListener("close", () => {
      document.body.classList.remove("photo-dialog-open");
      photoDialogImage.removeAttribute("src");
    });
  }
});