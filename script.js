(() => {
  const header = document.querySelector("[data-header]");
  const form = document.querySelector("[data-lead-form]");
  const formNote = document.querySelector("[data-form-note]");
  const formCard = document.querySelector("#lead-form");
  const lightSections = [...document.querySelectorAll(".section-light")];

  const scrollToForm = () => {
    formCard?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  document.querySelectorAll("[data-scroll-form]").forEach((button) => {
    button.addEventListener("click", scrollToForm);
  });

  const updateHeaderTheme = () => {
    const checkpoint = window.scrollY + 120;
    const isLight = lightSections.some((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      return checkpoint >= top && checkpoint < bottom;
    });
    header?.classList.toggle("is-light", isLight);
  };

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    formNote.textContent = "Thanks. Your details are captured and ready to connect to your CRM.";
    form.reset();
  });

  window.addEventListener("scroll", updateHeaderTheme, { passive: true });
  window.addEventListener("resize", updateHeaderTheme);
  updateHeaderTheme();
})();
