document.addEventListener("DOMContentLoaded", () => {
  // Menu burger responsive
  const menu = document.querySelector("#menuToggle");
  const nav = document.querySelector("#siteNav");
  if (menu && nav) menu.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(opened));
  });

  // Thème clair/sombre mémorisé
  const theme = document.querySelector("#themeToggle");
  if (localStorage.getItem("club-theme") === "dark") document.body.classList.add("dark");
  if (theme) theme.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("club-theme", document.body.classList.contains("dark") ? "dark" : "light");
  });

  // Filtre des cartes d'activités
  const search = document.querySelector("#activitySearch");
  const cards = document.querySelectorAll(".activity-card");
  const empty = document.querySelector("#noResults");
  if (search) search.addEventListener("input", () => {
    const q = search.value.trim().toLocaleLowerCase("fr");
    let count = 0;
    cards.forEach(card => {
      const match = (card.dataset.search + " " + card.innerText).toLocaleLowerCase("fr").includes(q);
      card.hidden = !match;
      if (match) count++;
    });
    if (empty) empty.hidden = count !== 0;
  });

  // Validation côté navigateur uniquement : aucun e-mail n'est envoyé.
  const form = document.querySelector("#contactForm");
  const output = document.querySelector("#formMessage");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const subject = form.elements.subject.value;
    const message = form.elements.message.value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !validEmail || !subject || !message) {
      output.textContent = "Veuillez remplir tous les champs avec une adresse e-mail valide.";
      output.classList.add("error");
    } else {
      output.textContent = "Merci " + name + " ! Le formulaire est valide (démonstration uniquement).";
      output.classList.remove("error");
      form.reset();
    }
  });
});