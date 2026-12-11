/**
 * CodeGym Career — MDBootstrap 5 Interactive Controller
 */

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("mainNavbar");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const navLinks = document.querySelectorAll(".cg-nav-link");
  const navbarCollapse = document.getElementById("navbarContent");
  const sections = document.querySelectorAll("main section[id]");

  // 1. Navbar dynamic Material elevation + Back-to-top FAB visibility
  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 24);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 420);
    }

    // Highlight active nav link based on scroll position
    let currentSectionId = "hero";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", target === currentSectionId);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 2. Smooth back-to-top action
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 3. Auto-close mobile navbar when clicking a nav link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show") && window.mdb?.Collapse) {
        const instance = mdb.Collapse.getInstance(navbarCollapse) || new mdb.Collapse(navbarCollapse);
        instance.hide();
      }
    });
  });

  // 4. Material Registration Form Validation & Submission UX
  const form = document.getElementById("careerRegisterForm");
  const submitBtn = document.getElementById("submitRegisterBtn");
  const successAlert = document.getElementById("formSuccessAlert");

  if (form && submitBtn) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        const firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      // Show loading state to prevent duplicate submissions
      const btnLabel = submitBtn.querySelector(".btn-label");
      const btnSpinner = submitBtn.querySelector(".btn-spinner");
      submitBtn.disabled = true;
      btnLabel?.classList.add("d-none");
      btnSpinner?.classList.remove("d-none");

      // Simulate async submission
      window.setTimeout(() => {
        submitBtn.disabled = false;
        btnLabel?.classList.remove("d-none");
        btnSpinner?.classList.add("d-none");

        form.reset();
        form.classList.remove("was-validated");

        // Reset MDB floating labels after form.reset()
        form.querySelectorAll(".form-outline input, .form-outline textarea").forEach((field) => {
          field.classList.remove("active");
        });

        if (successAlert) {
          successAlert.classList.remove("d-none");
          successAlert.classList.add("d-flex");
          successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }, 800);
    });
  }
});
