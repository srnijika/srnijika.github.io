(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (selector) => document.querySelector(selector);
  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);

  /* ====== Tema (com preferência do sistema) ====== */
  const root = document.documentElement;
  const themeToggle = $("#theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  const initialTheme = savedTheme || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  root.setAttribute("data-theme", initialTheme);

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  /* ====== Menu mobile ====== */
  const menuToggle = $("#menu-toggle");
  const nav = $("#nav");
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ====== Textos e metadados ====== */
  document.title = data.tituloDocumento || `${data.nome} | Portfólio`;
  document.querySelector('meta[name="description"]').setAttribute("content", data.descricaoMeta || "");
  document.querySelector('meta[property="og:title"]').setAttribute("content", document.title);
  document.querySelector('meta[property="og:description"]').setAttribute("content", data.descricaoMeta || "");

  $("#brand-name").textContent = data.nome;
  if (data.foto) {
    document.querySelectorAll("[data-foto]").forEach((img) => {
      img.src = data.foto;
      img.alt = `Foto de perfil de ${data.nome}`;
    });
    document.querySelector('link[rel="icon"]').href = data.foto;
  }
  $("#hero-badge").textContent = data.badge;
  $("#hero-name").textContent = data.nome;
  $("#hero-role").textContent = data.role;
  $("#hero-bio").textContent = data.bio;
  $("#footer-name").textContent = data.nome;
  $("#year").textContent = new Date().getFullYear();
  $("#contact-lead").textContent = data.contatoLead;

  const mailto = `mailto:${data.email}`;
  $("#contact-email").textContent = data.email;
  $("#contact-email").setAttribute("href", mailto);
  $("#contact-cta").setAttribute("href", mailto);

  /* ====== Redes sociais ====== */
  $("#social-links").innerHTML = (data.redes || [])
    .map((rede) => `<li><a href="${escapeHTML(rede.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(rede.label)} ↗</a></li>`)
    .join("");

  /* ====== Sobre ====== */
  $("#about-text").innerHTML = (data.sobre || [])
    .map((paragrafo) => `<p>${escapeHTML(paragrafo)}</p>`)
    .join("");
  $("#stats").innerHTML = (data.stats || [])
    .map((stat) => `<div class="stat"><span class="stat-value">${escapeHTML(stat.valor)}</span><span class="stat-label">${escapeHTML(stat.label)}</span></div>`)
    .join("");

  /* ====== Habilidades ====== */
  $("#skills-grid").innerHTML = (data.habilidades || [])
    .map((grupo) => `
      <article class="skill-card reveal">
        <h3>${escapeHTML(grupo.categoria)}</h3>
        <div class="tags">${(grupo.itens || []).map((item) => `<span class="tag">${escapeHTML(item)}</span>`).join("")}</div>
      </article>`)
    .join("");

  /* ====== Projetos + filtros ====== */
  const projetos = data.projetos || [];
  const categorias = ["Todos", ...new Set(projetos.map((p) => p.categoria).filter(Boolean))];
  const filtersEl = $("#project-filters");
  const projectsEl = $("#projects-grid");

  function renderProjetos(categoria) {
    const lista = categoria === "Todos" ? projetos : projetos.filter((p) => p.categoria === categoria);
    if (!lista.length) {
      projectsEl.innerHTML = `
        <div class="empty-state reveal">
          <span class="empty-icon" aria-hidden="true">{ &lt;/&gt; }</span>
          <h3>${escapeHTML(data.projetosVazioTitulo || "Projetos em breve")}</h3>
          <p>${escapeHTML(data.projetosVazioTexto || "Novos projetos em breve.")}</p>
          ${(data.redes || []).length ? `<a class="btn btn-ghost" href="${escapeHTML(data.redes[0].url)}" target="_blank" rel="noopener noreferrer">Ver meu GitHub ↗</a>` : ""}
        </div>`;
      observarReveals();
      return;
    }
    projectsEl.innerHTML = lista.map((projeto, index) => {
      const links = [];
      if (projeto.repo) links.push(`<a href="${escapeHTML(projeto.repo)}" target="_blank" rel="noopener noreferrer">Código ↗</a>`);
      if (projeto.demo) links.push(`<a href="${escapeHTML(projeto.demo)}" target="_blank" rel="noopener noreferrer">Demo ↗</a>`);
      return `
        <article class="project-card reveal">
          <div class="project-top">
            <span class="project-index">${String(index + 1).padStart(2, "0")}</span>
            ${projeto.categoria ? `<span class="tag">${escapeHTML(projeto.categoria)}</span>` : ""}
          </div>
          <h3>${escapeHTML(projeto.nome)}</h3>
          <p>${escapeHTML(projeto.descricao)}</p>
          <div class="tags">${(projeto.tags || []).map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`).join("")}</div>
          ${links.length ? `<div class="project-links">${links.join("")}</div>` : ""}
        </article>`;
    }).join("");
    observarReveals();
  }

  filtersEl.innerHTML = categorias.length > 1
    ? categorias.map((cat, i) =>
        `<button class="filter-btn${i === 0 ? " active" : ""}" type="button" data-categoria="${escapeHTML(cat)}">${escapeHTML(cat)}</button>`
      ).join("")
    : "";

  filtersEl.addEventListener("click", (event) => {
    const botao = event.target.closest(".filter-btn");
    if (!botao) return;
    filtersEl.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    botao.classList.add("active");
    renderProjetos(botao.dataset.categoria);
  });
  renderProjetos("Todos");

  /* ====== Experiência ====== */
  $("#timeline").innerHTML = (data.experiencia || [])
    .map((item) => `
      <li class="timeline-item reveal">
        <span class="timeline-period">${escapeHTML(item.periodo)}</span>
        <h3>${escapeHTML(item.cargo)}</h3>
        <p class="timeline-org">${escapeHTML(item.organizacao)}</p>
        <p>${escapeHTML(item.descricao)}</p>
      </li>`)
    .join("");

  /* ====== Copiar e-mail ====== */
  const toast = $("#toast");
  let toastTimer;
  function mostrarToast(mensagem) {
    toast.textContent = mensagem;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  $("#copy-email").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      mostrarToast("E-mail copiado!");
    } catch {
      mostrarToast(`E-mail: ${data.email}`);
    }
  });

  /* ====== Animação ao rolar ====== */
  let observer;
  function observarReveals() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
    }
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => observer.observe(el));
  }
  observarReveals();

  /* ====== Link ativo na navegação ====== */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = nav.querySelectorAll("a");
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((section) => navObserver.observe(section));
  }
})();
