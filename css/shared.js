/* shared.js — nav + footer + favicon + active link */

const NAV_HTML = `
<div id="floatAlert">
  <div class="al-glow"></div>
  <div class="al-top">
    <div class="al-badge"><div class="al-dot"></div>Avis</div>
    <div class="al-x" id="alertClose">×</div>
  </div>
  <div class="al-title">Portes ouvertes — 14 mars 2026</div>
  <div class="al-body">Inscriptions requises. Places limitées. Venez découvrir l'ECP en famille.</div>
  <div class="al-actions">
    <a class="al-btn1" href="admission.html">S'inscrire →</a>
    <button class="al-btn2" id="alertDismiss">Plus tard</button>
  </div>
</div>

<nav id="nav">
  <div class="nav-in">
    <a class="nav-logo" href="index.html">
      <img src="../assets/charles-perrault-logo.png"
           alt="École Charles-Perrault"
           class="nav-logo-img"
           style="display:none !important"
           onload="this.style.cssText='display:block !important';this.nextElementSibling.style.display='none'"
           onerror="this.style.cssText='display:none !important';this.nextElementSibling.style.display='flex'">
      <div class="nav-logo-fallback" style="display:flex">
        <div class="nav-crest">É</div>
        <div class="nav-brand">
          <strong>École Charles-Perrault</strong>
          <span>École primaire privée · Roxboro</span>
        </div>
      </div>
    </a>
    <div class="nav-items">

      <div class="nitem">
        <a class="nbtn" href="about.html" data-pages="about">L'École <span class="ncaret">▾</span></a>
        <div class="dd">
          <div class="dd-lbl">L'institution</div>
          <a class="ddi" href="about.html">À propos</a>
          <a class="ddi" href="about.html#history">Historique</a>
          <a class="ddi" href="about.html#values">Mission et valeurs</a>
          <a class="ddi" href="about.html#values">Devise</a>
          <div class="dd-sep"></div>
          <div class="dd-lbl">Gouvernance</div>
          <a class="ddi" href="about.html#team">Conseil d'administration</a>
          <a class="ddi" href="about.html#team">Comité de parents bénévoles</a>
          <div class="dd-sep"></div>
          <a class="ddi" href="calendar.html">📅 Calendrier scolaire</a>
          <a class="ddi accent" href="events.html">🚪 Portes ouvertes</a>
        </div>
      </div>

      <div class="nitem">
        <a class="nbtn" href="pedagogie.html" data-pages="pedagogie">Vie pédagogique <span class="ncaret">▾</span></a>
        <div class="dd">
          <div class="dd-lbl">Niveaux</div>
          <a class="ddi" href="pedagogie.html#prescolaire">🌱 Préscolaire</a>
          <a class="ddi" href="pedagogie.html#primaire">📚 Primaire (1re – 6e)</a>
          <div class="dd-sep"></div>
          <div class="dd-lbl">Programme</div>
          <a class="ddi" href="pedagogie.html#projet">Projet éducatif</a>
          <a class="ddi" href="pedagogie.html#enrichi">Programme enrichi</a>
          <a class="ddi" href="pedagogie.html#francais">Français international</a>
          <div class="dd-sep"></div>
          <a class="ddi" href="about.html#team">👩‍🏫 L'équipe pédagogique</a>
        </div>
      </div>

      <div class="nitem">
        <a class="nbtn" href="vie-etudiante.html" data-pages="vie-etudiante,extracurricular">Vie étudiante <span class="ncaret">▾</span></a>
        <div class="dd">
          <div class="dd-lbl">Règles et politiques</div>
          <a class="ddi" href="vie-etudiante.html#code-de-vie">Code de vie</a>
          <a class="ddi" href="vie-etudiante.html#regles">Règles de fonctionnement</a>
          <a class="ddi" href="vie-etudiante.html#lutte">Plan lutte intimidation</a>
          <div class="dd-sep"></div>
          <div class="dd-lbl">Vie scolaire</div>
          <a class="ddi" href="vie-etudiante.html#pacifique">Vers le pacifique</a>
          <a class="ddi" href="vie-etudiante.html#protecteur">Protecteur de l'élève</a>
          <a class="ddi" href="vie-etudiante.html#entraide">Club Enfants Entraide</a>
          <a class="ddi" href="vie-etudiante.html#brigadiers">Brigadiers scolaires</a>
          <div class="dd-sep"></div>
          <a class="ddi accent" href="extracurricular.html">⚽ Activités parascolaires</a>
        </div>
      </div>

      <div class="nitem">
        <a class="nbtn" href="services.html" data-pages="services,cafeteria,service-garde,service-eleve,uniformes">Services <span class="ncaret">▾</span></a>
        <div class="dd">
          <a class="ddi" href="cafeteria.html">🍽️ Cafétéria</a>
          <a class="ddi" href="service-garde.html">🌙 Service de garde</a>
          <a class="ddi" href="extracurricular.html">⚽ Activités parascolaires</a>
          <a class="ddi" href="service-eleve.html">📖 Service à l'élève</a>
          <a class="ddi" href="uniformes.html">👕 Uniformes</a>
        </div>
      </div>

      <div class="nitem">
        <a class="nbtn" href="contact.html" data-pages="contact,gallery,events,carriere,dons">Nous joindre <span class="ncaret">▾</span></a>
        <div class="dd right">
          <a class="ddi" href="contact.html">📞 Nous contacter</a>
          <a class="ddi" href="contact.html">📍 Nous trouver</a>
          <a class="ddi" href="gallery.html">📷 Galerie photo</a>
          <a class="ddi" href="events.html">📅 Événements</a>
          <a class="ddi" href="carriere.html">💼 Carrière</a>
          <a class="ddi" href="dons.html">❤️ Dons</a>
          <div class="dd-sep"></div>
          <a class="ddi lock" href="login.html">Se connecter</a>
        </div>
      </div>

    </div>
    <div class="nav-right">
      <div class="lang-pair">
        <div class="lang-circle active" id="lcFR">FR</div>
        <div class="lang-circle" id="lcEN">EN</div>
      </div>
      <a class="nav-adm" href="admission.html">Admission</a>
    </div>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer>
  <div class="container">
    <div class="fg">
      <div>
        <div class="fbrand">École Charles-Perrault</div>
        <div class="fdesc" style="margin-top:12px">106, rue Cartier, Roxboro<br>Québec, H8Y 1G8<br><br>(514) 684-5043<br>secretariat@ecolecharles-perrault.ca</div>
        <div class="fsocs">
          <a class="fsoc" href="https://www.facebook.com/EcoleCharlesPerraultPierrefonds/" target="_blank" rel="noopener">f Facebook</a>
          <a class="fsoc" href="https://www.linkedin.com/company/ecpp1989/" target="_blank" rel="noopener">in LinkedIn</a>
          <a class="fsoc" href="https://www.instagram.com/ecolecharlesperrault/" target="_blank" rel="noopener">📷 Instagram</a>
        </div>
      </div>
      <div class="fc">
        <h4>L'École</h4>
        <a class="fl" href="about.html">À propos</a>
        <a class="fl" href="about.html#history">Historique</a>
        <a class="fl" href="about.html#values">Mission et valeurs</a>
        <a class="fl" href="about.html#team">Conseil d'administration</a>
        <a class="fl" href="events.html">Portes ouvertes</a>
        <a class="fl" href="calendar.html">Calendrier scolaire</a>
      </div>
      <div class="fc">
        <h4>Services</h4>
        <a class="fl" href="cafeteria.html">Cafétéria</a>
        <a class="fl" href="service-garde.html">Service de garde</a>
        <a class="fl" href="extracurricular.html">Parascolaire</a>
        <a class="fl" href="extracurricular.html">Codeurs en Herbe</a>
        <a class="fl" href="uniformes.html">Uniformes</a>
        <a class="fl" href="service-eleve.html">Service à l'élève</a>
      </div>
      <div class="fc">
        <h4>Familles</h4>
        <a class="fl" href="admission.html">Admission</a>
        <a class="fl" href="gallery.html">Galerie photo</a>
        <a class="fl" href="contact.html">Nous joindre</a>
        <a class="fl" href="carriere.html">Carrière</a>
        <a class="fl" href="dons.html">Dons</a>
        <a class="fl" href="login.html">Espace admin</a>
      </div>
    </div>
    <div class="fbot">
      <span>© 2026 École Charles-Perrault. Tous droits réservés. OSBL.</span>
      <div class="fbot-right">
        <span>Politique de confidentialité</span>
        <span>Loi 25</span>
        <div class="fvalde">🎨 Concept · Valde Industries</div>
      </div>
    </div>
  </div>
</footer>`;

document.addEventListener("DOMContentLoaded", () => {
    /* ── Favicon from logo ── */
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/png";
    link.href = "../assets/charles-perrault-logo.png";
    document.head.appendChild(link);

    /* ── Inject nav + footer ── */
    const navMount = document.getElementById("nav-mount");
    const footerMount = document.getElementById("footer-mount");
    if (navMount) navMount.innerHTML = NAV_HTML;
    if (footerMount) footerMount.innerHTML = FOOTER_HTML;

    /* ── Active nav tab ── */
    const page =
        window.location.pathname.split("/").pop().replace(".html", "") ||
        "index";
    document.querySelectorAll("#nav .nbtn[data-pages]").forEach((btn) => {
        const pages = btn.getAttribute("data-pages").split(",");
        if (pages.includes(page)) {
            btn.style.color = "var(--red)";
            btn.style.background = "var(--red-s)";
        }
    });
    if (page === "admission") {
        const adm = document.querySelector(".nav-adm");
        if (adm) {
            adm.style.background = "var(--red-d)";
            adm.style.boxShadow = "0 0 0 3px rgba(193,18,31,.25)";
        }
    }

    /* ── Alert ── */
    /* ── Alert: hide if already dismissed, save to localStorage ── */
    const ALERT_KEY = "ecp_alert_dismissed_v1";
    const alert = document.getElementById("floatAlert");
    if (alert && localStorage.getItem(ALERT_KEY)) {
        alert.style.display = "none";
    }

    document.addEventListener("click", (e) => {
        if (e.target.id === "alertClose" || e.target.id === "alertDismiss") {
            const a = document.getElementById("floatAlert");
            if (a) {
                a.style.display = "none";
                localStorage.setItem(ALERT_KEY, "1");
            }
        }
        if (e.target.id === "lcFR") {
            e.target.classList.add("active");
            const en = document.getElementById("lcEN");
            if (en) en.classList.remove("active");
        }
        if (e.target.id === "lcEN") {
            e.target.classList.add("active");
            const fr = document.getElementById("lcFR");
            if (fr) fr.classList.remove("active");
        }
    });

    /* ── Hamburger ── */
    setTimeout(injectHamburger, 0);
});

function buildMobileMenu() {
    const existing = document.getElementById("mobileMenu");
    if (existing) existing.remove();
    const menu = document.createElement("div");
    menu.id = "mobileMenu";
    menu.className = "mobile-menu";
    menu.innerHTML = `
    <div class="mobile-menu-section"><a class="mobile-menu-header" href="about.html">L'École</a></div>
    <div class="mobile-menu-section">
      <div class="mobile-menu-header" onclick="toggleMobileSub(this)">Vie pédagogique <span class="mobile-menu-caret">▾</span></div>
      <div class="mobile-menu-sub">
        <a href="pedagogie.html">🌱 Préscolaire</a>
        <a href="pedagogie.html#primaire">📚 Primaire</a>
        <a href="pedagogie.html#projet">Projet éducatif</a>
      </div>
    </div>
    <div class="mobile-menu-section">
      <div class="mobile-menu-header" onclick="toggleMobileSub(this)">Vie étudiante <span class="mobile-menu-caret">▾</span></div>
      <div class="mobile-menu-sub">
        <a href="vie-etudiante.html">Code de vie</a>
        <a href="vie-etudiante.html#lutte">Plan lutte intimidation</a>
        <a href="vie-etudiante.html#entraide">Club Enfants Entraide</a>
        <a href="extracurricular.html">⚽ Activités parascolaires</a>
      </div>
    </div>
    <div class="mobile-menu-section">
      <div class="mobile-menu-header" onclick="toggleMobileSub(this)">Services <span class="mobile-menu-caret">▾</span></div>
      <div class="mobile-menu-sub">
        <a href="cafeteria.html">🍽️ Cafétéria</a>
        <a href="service-garde.html">🌙 Service de garde</a>
        <a href="extracurricular.html">⚽ Parascolaires</a>
        <a href="service-eleve.html">📖 Service à l'élève</a>
        <a href="uniformes.html">👕 Uniformes</a>
      </div>
    </div>
    <div class="mobile-menu-section"><a class="mobile-menu-header" href="contact.html">Nous joindre</a></div>
    <div class="mobile-menu-section"><a class="mobile-menu-header" href="calendar.html">📅 Calendrier scolaire</a></div>
    <div class="mobile-menu-section"><a class="mobile-menu-header" href="gallery.html">📷 Galerie photo</a></div>
    <div class="mobile-menu-bottom">
      <a class="btn btn-red" href="admission.html" style="justify-content:center">Admission →</a>
      <a class="btn btn-out" href="login.html" style="justify-content:center">Se connecter</a>
    </div>`;
    document.body.appendChild(menu);
}

function toggleMobileSub(header) {
    const sub = header.nextElementSibling;
    const caret = header.querySelector(".mobile-menu-caret");
    const isOpen = sub.classList.contains("open");
    document
        .querySelectorAll(".mobile-menu-sub.open")
        .forEach((s) => s.classList.remove("open"));
    document
        .querySelectorAll(".mobile-menu-caret.open")
        .forEach((c) => c.classList.remove("open"));
    if (!isOpen) {
        sub.classList.add("open");
        caret.classList.add("open");
    }
}

function injectHamburger() {
    const navIn = document.querySelector(".nav-in");
    if (!navIn) return;
    const burger = document.createElement("div");
    burger.className = "nav-hamburger";
    burger.innerHTML = "<span></span><span></span><span></span>";
    burger.addEventListener("click", () => {
        const menu = document.getElementById("mobileMenu");
        if (!menu) {
            buildMobileMenu();
            document.getElementById("mobileMenu").classList.add("open");
        } else {
            menu.classList.toggle("open");
        }
        burger.classList.toggle("open");
    });
    navIn.appendChild(burger);
}
//
