(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function lookup(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, window);
  }

  var ICON = {
    eye: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 5c-5 0-9 4.5-10 7 1 2.5 5 7 10 7s9-4.5 10-7c-1-2.5-5-7-10-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-2a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>',
    down: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M11 3h2v9.2l3.6-3.6L18 10l-6 6-6-6 1.4-1.4L11 12.2V3zM5 19h14v2H5z"/></svg>',
    out: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H7v10h10v-4h2v6H5V5z"/></svg>',
    gh: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.300.1-2.700 0 0 .8-.3 2.800 1a9.600 9.600 0 0 1 5 0c1.900-1.300 2.800-1 2.800-1 .5 1.400.2 2.400.1 2.700.6.7 1 1.600 1 2.700 0 3.900-2.400 4.700-4.600 5 .4.3.7.9.7 1.800v2.700c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
    in: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm6.5 0h3.8v1.6h.1c.5-1 1.800-1.900 3.700-1.900 4 0 4.700 2.600 4.700 6V21h-4v-5.100c0-1.200 0-2.800-1.700-2.800s-2 1.300-2 2.700V21h-4V9.5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.200L4.500 7H4v.5l8 5.300 8-5.300V7h-.5L12 12.200z"/></svg>'
  };

  /* ---- branding ------------------------------------------------------- */
  function paintBranding() {
    $$("[data-bind]").forEach(function (el) {
      var v = lookup(el.getAttribute("data-bind"));
      if (v != null) el.textContent = v;
    });
    var soc = $("#footerSocial");
    if (soc) {
      var s = window.social || {}, out = [];
      if (s.githubUrl) out.push('<a href="' + esc(s.githubUrl) + '" target="_blank" rel="noopener noreferrer">' + ICON.gh + "GitHub</a>");
      if (s.linkedinUrl) out.push('<a href="' + esc(s.linkedinUrl) + '" target="_blank" rel="noopener noreferrer">' + ICON.in + esc(s.linkedinLabel || "LinkedIn") + "</a>");
      if (s.email) out.push('<a href="mailto:' + esc(s.email) + '">' + ICON.mail + "Email</a>");
      soc.innerHTML = out.join("");
    }
    document.title = laboratory.name + " | " + laboratory.tagline;
  }

  /* ---- theme ---------------------------------------------------------- */
  function applyTheme(t) {
    if (t) document.documentElement.setAttribute("data-theme", t);
    else document.documentElement.removeAttribute("data-theme");
  }
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  function setupTheme() {
    var saved = null;
    try { saved = localStorage.getItem("cc-theme"); } catch (e) {}
    if (saved) applyTheme(saved);
    $("#themeBtn").addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("cc-theme", next); } catch (e) {}
    });
  }

  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove("is-on"); }, 2200);
  }

  /* ---- pages ---------------------------------------------------------- */
  function actions(m) {
    var p = m.pdfs[0];
    return (
      '<button class="btn" type="button" data-preview="' + m.id + '">' + ICON.eye + "Read here</button>" +
      '<a class="btn btn--ghost" href="' + esc(p.file) + '" target="_blank" rel="noopener noreferrer">' + ICON.out + "Open in tab</a>" +
      '<a class="btn btn--ghost" href="' + esc(p.file) + '" download>' + ICON.down + "Download</a>"
    );
  }

  function renderHome() {
    var mods = modules.slice();
    /* Module 5 sits at the top of the stack, Module 1 at the ground. */
    var stack = mods.slice().reverse().map(function (m) {
      return (
        '<a class="stratum stratum--' + m.id + '" href="#/modules/' + m.id + '">' +
          '<span class="stratum__n">' + m.id + "</span>" +
          '<span class="stratum__t">' + esc(m.title) + "</span>" +
          '<span class="stratum__p">' + m.slides + " slides</span>" +
        "</a>"
      );
    }).join("");

    var chars = characteristics.map(function (c) {
      return "<li><b>" + esc(c.name) + "</b><span>" + esc(c.line) + "</span></li>";
    }).join("");

    return (
      '<section class="hero">' +
        '<div class="hero__copy">' +
          '<p class="hero__meta">' + esc(labMeta.subjectCode) + " &middot; " + esc(labMeta.academicYear) + "</p>" +
          "<h1>" + esc(labMeta.subjectName) + "</h1>" +
          '<p class="hero__lede">Computing delivered over the internet, on demand, and paid for by use. Five modules take you from the data center and the virtual machine up to the services you actually rent.</p>' +
          '<div class="hero__cta">' +
            '<a class="btn btn--solid" href="#/modules/1">Start with Module 1</a>' +
            '<a class="btn btn--ghost" href="#/modules">All modules</a>' +
          "</div>" +
        "</div>" +
        '<div class="hero__stack" role="navigation" aria-label="The five modules, stacked from foundations at the bottom to AWS at the top">' +
          stack +
          '<p class="hero__caption">Read it from the ground up: each module sits on the one below.</p>' +
        "</div>" +
      "</section>" +
      '<section class="band">' +
        '<div class="wrap split">' +
          "<div>" +
            "<h2>Five things that make it cloud</h2>" +
            '<p class="muted">From Module 1. A service has to show all five; otherwise it is just hosting.</p>' +
          "</div>" +
          '<ol class="chars">' + chars + "</ol>" +
        "</div>" +
      "</section>"
    );
  }

  function renderModules(focus) {
    var rows = modules.map(function (m) {
      return (
        '<article class="mod' + (String(focus) === String(m.id) ? " is-focus" : "") + '" id="module-' + m.id + '">' +
          '<div class="mod__n" aria-hidden="true">' + m.id + "</div>" +
          '<div class="mod__body">' +
            "<h2>" + esc(m.title) + "</h2>" +
            '<p class="muted">' + esc(m.subtitle) + "</p>" +
            '<ul class="topics">' + m.topics.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
            '<div class="mod__act">' + actions(m) + '<span class="mod__meta">' + m.slides + " slides</span></div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
    return (
      '<div class="wrap page">' +
        '<header class="page__head"><h1>Modules</h1>' +
        '<p class="muted">Five units for ' + esc(labMeta.subjectCode) + ", " + esc(labMeta.subjectName) + ". Each opens as a PDF.</p></header>" +
        rows +
      "</div>"
    );
  }

  function renderTools() {
    var cats = [];
    tools.forEach(function (t) { if (cats.indexOf(t.category) < 0) cats.push(t.category); });
    return (
      '<div class="wrap page">' +
        '<header class="page__head"><h1>Tools and technologies</h1>' +
        '<p class="muted">Platforms, services and hypervisors named across the five modules.</p></header>' +
        '<div class="filters">' +
          '<input id="toolSearch" type="search" placeholder="Search tools" aria-label="Search tools" autocomplete="off">' +
          '<div class="chips" id="toolChips">' +
            '<button class="chip is-on" type="button" data-cat="">All</button>' +
            cats.map(function (c) { return '<button class="chip" type="button" data-cat="' + esc(c) + '">' + esc(c) + "</button>"; }).join("") +
          "</div>" +
        "</div>" +
        '<div class="grid" id="toolGrid"></div>' +
      "</div>"
    );
  }

  function toolCards(q, cat) {
    q = (q || "").toLowerCase();
    var list = tools.filter(function (t) {
      var hit = !q || (t.id + " " + t.name + " " + t.desc + " " + t.category).toLowerCase().indexOf(q) >= 0;
      return hit && (!cat || t.category === cat);
    });
    if (!list.length) return '<p class="empty">No tool matches that search.</p>';
    return list.map(function (t) {
      return (
        '<article class="tool">' +
          '<p class="tool__cat">' + esc(t.category) + "</p>" +
          "<h3>" + esc(t.name) + "</h3>" +
          "<p>" + esc(t.desc) + "</p>" +
          '<div class="tool__foot">' +
            "<span>" + t.modules.map(function (n) { return "Module " + n; }).join(", ") + "</span>" +
            '<a href="' + esc(t.url) + '" target="_blank" rel="noopener noreferrer">Website ' + ICON.out + "</a>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function wireTools() {
    var grid = $("#toolGrid"), box = $("#toolSearch"), cat = "";
    function paint() { grid.innerHTML = toolCards(box.value, cat); }
    box.addEventListener("input", paint);
    $("#toolChips").addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]");
      if (!b) return;
      cat = b.getAttribute("data-cat");
      $$("#toolChips .chip").forEach(function (c) { c.classList.toggle("is-on", c === b); });
      paint();
    });
    paint();
  }

  function renderProjects() {
    var body = projects.length
      ? '<div class="grid">' + projects.map(function (p) {
          return (
            '<article class="tool"><p class="tool__cat">' + esc(p.tools || "") + "</p><h3>" + esc(p.title) + "</h3><p>" + esc(p.desc) + "</p>" +
            (p.github ? '<div class="tool__foot"><span></span><a href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer">Repository ' + ICON.out + "</a></div>" : "") +
            "</article>"
          );
        }).join("") + "</div>"
      : '<div class="emptybox"><h2>No projects yet</h2><p>Cloud Computing projects will appear here once they are added to <code>assets/js/data.js</code>.</p></div>';
    return '<div class="wrap page"><header class="page__head"><h1>Projects</h1></header>' + body + "</div>";
  }

  function renderProfile() {
    var rows = [
      ["Student ID", student.idNumber], ["Programme", student.section],
      ["Faculty", student.faculty], ["Role", student.profession],
      ["Subject", labMeta.subjectName + " (" + labMeta.subjectCode + ")"], ["Academic year", labMeta.academicYear]
    ].map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("");
    return (
      '<div class="wrap page"><header class="page__head"><h1>Profile</h1></header>' +
        '<div class="idcard">' +
          '<div class="idcard__photo">' +
            (student.photo ? '<img src="' + esc(student.photo) + '" alt="' + esc(student.name) + '" onerror="this.remove()">' : "") +
          "</div>" +
          '<div class="idcard__body"><h2>' + esc(student.name) + "</h2><dl>" + rows + "</dl></div>" +
        "</div>" +
      "</div>"
    );
  }

  /* ---- PDF preview dialog -------------------------------------------- */
  var lastTrigger = null;
  function closePreview() {
    var d = $("#pdfDialog");
    if (d) d.remove();
    document.body.classList.remove("lock");
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  }
  function openPreview(id, trigger) {
    closePreview();
    lastTrigger = trigger;
    var m = modules.filter(function (x) { return String(x.id) === String(id); })[0];
    if (!m) return;
    var p = m.pdfs[0];
    var d = document.createElement("div");
    d.id = "pdfDialog";
    d.className = "dialog";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.setAttribute("aria-label", p.title);
    d.innerHTML =
      '<div class="dialog__bar"><b>' + esc(p.title) + "</b>" +
        '<span><a class="btn btn--ghost" href="' + esc(p.file) + '" download>' + ICON.down + 'Download</a>' +
        '<button class="btn" type="button" data-close>Close</button></span></div>' +
      '<iframe src="' + esc(p.file) + '#view=FitH" title="' + esc(p.title) + '"></iframe>' +
      '<p class="dialog__note">If the PDF does not appear on your device, use <a href="' + esc(p.file) + '" target="_blank" rel="noopener noreferrer">Open in tab</a>.</p>';
    document.body.appendChild(d);
    document.body.classList.add("lock");
    $("[data-close]", d).focus();
    d.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closePreview(); });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePreview(); });

  /* ---- router --------------------------------------------------------- */
  function route() {
    var parts = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    var name = parts[0] || "home", view = $("#view"), html = "", after = null;
    closePreview();

    if (name === "modules") {
      html = renderModules(parts[1]);
      after = function () {
        var el = parts[1] && $("#module-" + parts[1]);
        if (el) el.scrollIntoView({ block: "start" });
      };
    } else if (name === "tools") { html = renderTools(); after = wireTools; }
    else if (name === "projects") html = renderProjects();
    else if (name === "profile") html = renderProfile();
    else { name = "home"; html = renderHome(); }

    view.innerHTML = html;
    $$(".nav a").forEach(function (a) { a.classList.toggle("is-on", a.getAttribute("data-nav") === name); });
    if (after) after(); else window.scrollTo(0, 0);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-preview]");
    if (b) openPreview(b.getAttribute("data-preview"), b);
  });
  window.addEventListener("hashchange", route);

  paintBranding();
  setupTheme();
  route();
})();
