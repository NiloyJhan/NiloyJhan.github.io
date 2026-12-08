(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  const current = document.body.dataset.page;
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.dataset.page === current) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll("[data-category]");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      card.hidden = !(filter === "all" || card.dataset.category.split(" ").includes(filter));
    });
  }));

  const search = document.querySelector("[data-search]");
  const articleCards = document.querySelectorAll("[data-searchable]");
  if (search) {
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      articleCards.forEach(card => card.hidden = !card.dataset.searchable.toLowerCase().includes(q));
    });
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: .08});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const note = document.querySelector("[data-form-status]");
      if (note) note.textContent = "The contact form is a design placeholder. Connect a form service and add its endpoint before publishing.";
    });
  }
})();
