document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  /* Year in footer */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* Sticky header & scroll */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile nav */
  const nav = document.querySelector(".main-nav");
  const navToggle = document.querySelector(".nav-toggle");
  if (nav && navToggle) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("is-open");
    });
  }

  /* Page transition */
  const transitionEl = document.querySelector(".page-transition");
  if (transitionEl) {
    transitionEl.classList.add("is-entering");
    setTimeout(() => transitionEl.classList.remove("is-entering"), 450);

    document.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        transitionEl.classList.add("is-leaving");
        setTimeout(() => {
          window.location.href = href;
        }, 260);
      });
    });
  }

  /* Scroll reveal */
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (revealItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
      }
    );

    revealItems.forEach((el) => observer.observe(el));
  }

  /* Counters */
  const counters = document.querySelectorAll("[data-counter]");
  if (counters.length) {
    const runCounter = (el) => {
      const target = Number(el.getAttribute("data-target") || "0");
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 1400;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(progress * target);
        el.textContent = `${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((el) => counterObserver.observe(el));
  }

  /* References slider on home */
  if (body.dataset.page === "home") {
    const cards = Array.from(document.querySelectorAll(".ref-card"));
    const prevBtn = document.querySelector(".slider-btn.prev");
    const nextBtn = document.querySelector(".slider-btn.next");
    let current = 0;

    const setActive = (index) => {
      cards.forEach((card, i) =>
        card.classList.toggle("is-active", i === index)
      );
    };

    if (cards.length) {
      setActive(0);
    }

    prevBtn?.addEventListener("click", () => {
      current = (current - 1 + cards.length) % cards.length;
      setActive(current);
    });

    nextBtn?.addEventListener("click", () => {
      current = (current + 1) % cards.length;
      setActive(current);
    });
  }

  /* Products filter + modal */
  if (body.dataset.page === "products") {
    const chips = document.querySelectorAll(".filter-chip");
    const cards = document.querySelectorAll(".product-card");

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        const filter = chip.getAttribute("data-filter");

        cards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const show = filter === "all" || category === filter;
          card.style.opacity = show ? "1" : "0.12";
          card.style.pointerEvents = show ? "auto" : "none";
        });
      });
    });

    const modal = document.getElementById("product-modal");
    const modalTitle = modal?.querySelector(".modal-title");
    const modalText = modal?.querySelector(".modal-text");

    const openModal = (title, description) => {
      if (!modal) return;
      if (modalTitle) modalTitle.textContent = title;
      if (modalText) modalText.textContent = description;
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
      if (!modal) return;
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
    };

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const title = card.querySelector("h3")?.textContent || "Product";
        const desc = card.querySelector("p")?.textContent || "";
        openModal(title, desc);
      });
    });

    modal?.querySelectorAll("[data-modal-close]").forEach((btn) => {
      btn.addEventListener("click", closeModal);
    });

    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  /* References filter + before/after slider */
  if (body.dataset.page === "references") {
    const chips = document.querySelectorAll(".filter-chip");
    const cards = document.querySelectorAll(".reference-card");

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        const filter = chip.getAttribute("data-filter");

        cards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const show = filter === "all" || category === filter;
          card.style.opacity = show ? "1" : "0.12";
        });
      });
    });

    const slider = document.querySelector(".before-after-slider");
    const beforeLayer = document.querySelector(".before-layer");
    if (slider && beforeLayer) {
      slider.addEventListener("input", (e) => {
        const value = Number(e.target.value);
        const rightInset = 100 - value;
        beforeLayer.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
      });
    }
  }

  /* Simple timeline animation (handled via scroll reveal) */

  /* Contact form (front-end only feedback) */
  if (body.dataset.page === "contact") {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");
    if (form && statusEl) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const required = ["name", "email", "subject", "message"];
        const missing = required.filter((field) => !formData.get(field));
        if (missing.length) {
          statusEl.textContent = "Please fill in all required fields.";
          statusEl.style.color = "#ffb3b3";
          return;
        }

        statusEl.textContent = "Thank you. Your message has been recorded.";
        statusEl.style.color = "#9ff7ff";
        form.reset();
      });
    }
  }
});

