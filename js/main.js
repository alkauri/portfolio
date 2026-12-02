(function(){
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- header state ---------- */
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");
  const closeMenu = () => {
    burger.classList.remove("open");
    navLinks.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Buka menu");
  };
  burger.addEventListener("click", () => {
    const open = !navLinks.classList.contains("open");
    burger.classList.toggle("open", open);
    navLinks.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  });
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      closeMenu();
      burger.focus();
    }
  });
  const mqMobile = window.matchMedia("(max-width: 720px)");
  const onMq = () => { if (!mqMobile.matches) closeMenu(); };
  if (mqMobile.addEventListener) mqMobile.addEventListener("change", onMq);
  else mqMobile.addListener(onMq);

  /* ---------- reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.04, rootMargin: "0px 0px -2% 0px" });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("in"));
  }

  /* ---------- active nav link ---------- */
  const sections = [...document.querySelectorAll("main section[id]")];
  const linkFor = id => navLinks.querySelector('a[href="#' + id + '"]');
  const setActive = id => {
    navLinks.querySelectorAll('a[href^="#"]').forEach(a => {
      a.classList.remove("active");
      a.removeAttribute("aria-current");
    });
    const link = linkFor(id);
    if (link) { link.classList.add("active"); link.setAttribute("aria-current", "location"); }
  };
  if ("IntersectionObserver" in window) {
    const navIo = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(s => navIo.observe(s));
  }

  /* ---------- theme toggle ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const themeColorMeta = document.getElementById("themeColorMeta");
  let isFusion = false;
  const applyTheme = (t) => {
    isFusion = (t === "fusion");
    document.documentElement.setAttribute("data-theme", t);
    if (themeColorMeta) themeColorMeta.setAttribute("content", isFusion ? "#140303" : "#050a12");
    try { localStorage.setItem("theme", t); } catch (e) {}
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isFusion));
      themeToggle.setAttribute("aria-label", isFusion ? "Mode Glacio" : "Mode Fusion");
    }
  };
  const initialTheme = (() => {
    try { const t = localStorage.getItem("theme"); if (t === "fusion" || t === "glacio") return t; } catch (e) {}
    return "glacio";
  })();
  applyTheme(initialTheme);
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(isFusion ? "glacio" : "fusion");
    });
  }

  /* ---------- project filters ---------- */
  const filterGrid = document.querySelector(".projects[data-filterable]");
  const filterBar = document.querySelector(".filters");
  if (filterGrid && filterBar) {
    filterBar.hidden = false;
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      const cat = btn.dataset.filter;
      filterBar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      filterGrid.querySelectorAll(".project").forEach((card) => {
        card.hidden = cat !== "all" && card.dataset.cat !== cat;
      });
    });
  }

  /* ---------- github stats (native JSON) ---------- */
  fetch("data/github.json")
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data) return;
      if (typeof data.publicRepos === "number") {
        document.querySelectorAll('[data-gh="publicRepos"]').forEach((el) => {
          el.textContent = String(data.publicRepos);
        });
      }
      const langsEl = document.getElementById("ghLangs");
      if (langsEl && Array.isArray(data.topLanguages) && data.topLanguages.length) {
        langsEl.textContent = "";
        data.topLanguages.forEach((lang) => {
          const li = document.createElement("li");
          const name = document.createElement("span");
          name.textContent = lang.name;
          const count = document.createElement("b");
          count.textContent = String(lang.count);
          li.append(name, count);
          langsEl.appendChild(li);
        });
      }
      const recentEl = document.getElementById("ghRecent");
      if (recentEl && Array.isArray(data.recent) && data.recent.length) {
        recentEl.textContent = "";
        data.recent.forEach((repo) => {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = repo.url;
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = repo.name;
          const meta = document.createElement("span");
          const yr = repo.pushedAt ? new Date(repo.pushedAt).getFullYear() : "";
          meta.textContent = [repo.language, yr].filter(Boolean).join(" · ");
          li.append(a, meta);
          recentEl.appendChild(li);
        });
      }
    })
    .catch(() => {});

  /* ---------- sound (single AudioContext + persisted) ---------- */
  const soundToggle = document.getElementById("soundToggle");
  const soundLabel = document.getElementById("soundToggleLabel");
  let soundOn = (() => {
    try { return localStorage.getItem("sound") === "on"; } catch (e) { return false; }
  })();
  let actx = null;
  const syncSoundUI = () => {
    if (soundLabel) soundLabel.textContent = soundOn ? "🔊" : "🔇";
    if (soundToggle) {
      soundToggle.setAttribute("aria-pressed", String(soundOn));
      soundToggle.setAttribute("aria-label", soundOn ? "Nonaktifkan efek suara" : "Aktifkan efek suara");
    }
  };
  syncSoundUI();
  const playBlip = () => {
    if (!soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!actx) actx = new AC();
      if (actx.state === "suspended") actx.resume();
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, actx.currentTime);
      gain.gain.setValueAtTime(0.035, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.11);
      osc.connect(gain); gain.connect(actx.destination);
      osc.start(); osc.stop(actx.currentTime + 0.12);
      osc.onended = () => { try { osc.disconnect(); gain.disconnect(); } catch (e) {} };
    } catch (e) {}
  };
  const setSound = (on) => {
    soundOn = Boolean(on);
    try { localStorage.setItem("sound", soundOn ? "on" : "off"); } catch (err) {}
    syncSoundUI();
    if (soundOn) playBlip();
  };
  if (soundToggle) {
    soundToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setSound(!soundOn);
    });
  }
  document.querySelectorAll("a, button").forEach(el => {
    if (el === soundToggle) return;
    el.addEventListener("click", playBlip);
  });

  /* ---------- resonance echo terminal ---------- */
  const termBox = document.getElementById("terminalBox");
  const termMin = document.getElementById("termMin");
  const termInput = document.getElementById("termInput");
  const termLog = document.getElementById("termLog");
  const termBody = document.getElementById("termBody");
  const termHistory = [];
  let termHistIdx = 0;
  const termCommands = {
    help: () => [
      "RESONANCE_OS v1.0 - DAFTAR PROTOKOL:",
      "  help        tampilkan protokol tersedia",
      "  about       ringkasan profil",
      "  projects    daftar project aktif",
      "  skills      muat matriks keahlian",
      "  theme       ganti tema Glacio / Fusion",
      "  sound       status atau 'sound on' / 'sound off'",
      "  waifu       panggil Suisui (Glacio)",
      "  contact     buka saluran koneksi",
      "  clear       bersihkan terminal",
    ],
    about: () => ["Al Kauri - mahasiswa Informatika, Universitas Bengkulu."],
    projects: () => [
      "PROJECT:",
      ...[...document.querySelectorAll("#projects .project h3")].map((h) => "  - " + h.textContent.trim()),
    ],
    skills: () => [
      "KEAHLIAN (BERDASARKAN REPO):",
      "  Web & Backend : PHP, Laravel, Filament, TypeScript, Bun, ElysiaJS, Drizzle, HTML/CSS/JS",
      "  Data & Vision : Python, OpenCV, PyTorch, scikit-image",
      "  Pendukung     : MySQL, Git, GitHub, VS Code",
    ],
    theme: () => {
      applyTheme(isFusion ? "glacio" : "fusion");
      return ["tema: " + (isFusion ? "fusion" : "glacio")];
    },
    sound: (args) => {
      if (args[0] === "on") { setSound(true); return ["suara: on"]; }
      if (args[0] === "off") { setSound(false); return ["suara: off"]; }
      return ["suara: " + (soundOn ? "on" : "off") + " (gunakan 'sound on' atau 'sound off')"];
    },
    waifu: () => [
      "SUISUI TERPANGGIL...",
      "  5★ Glacio · Rectifier",
      "  Water Cloud Breath · 120/120",
      "  Resonance frequency stable. ♥ istri sah",
    ],
    contact: () => [
      "SALURAN KONEKSI:",
      "  GitHub:   github.com/alkauri",
      "  Email:    alkauri44@gmail.com",
      "  LinkedIn: linkedin.com/in/alkauri",
    ],
  };
  const termPrint = (lines, cls) => {
    const frag = document.createDocumentFragment();
    lines.forEach(text => {
      const div = document.createElement("div");
      div.className = cls ? "term-line " + cls : "term-line";
      div.textContent = text;
      frag.appendChild(div);
    });
    termLog.appendChild(frag);
    if (termBody) termBody.scrollTop = termBody.scrollHeight;
  };
  const termRun = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const [name, ...args] = trimmed.toLowerCase().split(/\s+/);
    termPrint(["> " + trimmed], "cmd");
    if (name === "clear") { termLog.textContent = ""; return; }
    const fn = termCommands[name];
    if (!fn) { termPrint(["unknown protocol: '" + trimmed + "' - ketik 'help'"], "err"); return; }
    termPrint(fn(args));
  };
  if (termMin && termBox) {
    termMin.addEventListener("click", (e) => {
      e.stopPropagation();
      const minimized = termBox.classList.toggle("minimized");
      termMin.textContent = minimized ? "+" : "–";
      termMin.setAttribute("aria-expanded", String(!minimized));
      termMin.setAttribute("aria-label", minimized ? "Perbesar terminal" : "Minimalkan terminal");
    });
  }
  if (termInput) {
    termInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const val = termInput.value;
        termRun(val);
        if (val.trim()) termHistory.push(val.trim());
        termHistIdx = termHistory.length;
        termInput.value = "";
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (termHistory.length && termHistIdx > 0) {
          termHistIdx -= 1;
          termInput.value = termHistory[termHistIdx];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (termHistIdx < termHistory.length - 1) {
          termHistIdx += 1;
          termInput.value = termHistory[termHistIdx];
        } else {
          termHistIdx = termHistory.length;
          termInput.value = "";
        }
      }
    });
  }
  if (termBox && termInput) {
    termBox.addEventListener("click", () => {
      if (!termBox.classList.contains("minimized")) termInput.focus();
    });
    termInput.addEventListener("focus", () => { if (termBody) termBody.scrollTop = termBody.scrollHeight; });
  }

  /* ---------- copy email & print CV ---------- */
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    const labelSpan = copyBtn.querySelector("span");
    let copyTimer = null;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "alkauri44@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        if (labelSpan) labelSpan.textContent = "Tersalin ✓";
      } catch (e) {
        if (labelSpan) labelSpan.textContent = email;
      }
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => { if (labelSpan) labelSpan.textContent = "Salin Email"; }, 2200);
    });
  }

  /* ---------- detail modal ---------- */
  const modal = document.getElementById("detailModal");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalStack = document.getElementById("modalStack");
  const modalClose = document.getElementById("modalClose");
  const detailData = {
    "e-sppd": {
      tag: "Web · Laravel & Filament",
      title: "E-SPPD KPU Bengkulu",
      paragraphs: [
        "Latar belakang: pengelolaan surat perintah perjalanan dinas (SPPD) membutuhkan alur yang rapi dari pengajuan hingga pelaporan.",
        "Pendekatan: dibangun dengan Laravel dan panel admin Filament di atas basis data MySQL untuk menangani pengajuan, persetujuan, dan pelaporan.",
        "Status & catatan: repository publik tersedia di github.com/alkauri/e-sppd-kpu. Peran spesifik, status produksi/prototipe, dan izin penyebutan instansi menunggu konfirmasi pemilik (TODO(owner))."
      ],
      stack: ["Laravel", "Filament", "PHP", "MySQL"]
    },
    "cv-pipeline": {
      tag: "Computer Vision · Skripsi (WIP)",
      title: "Vision Pipeline — Proposal Skripsi",
      paragraphs: [
        "Latar belakang: menyusun fondasi teknis pengolahan citra digital dan klasifikasi visual untuk proposal skripsi Informatika di Universitas Bengkulu.",
        "Tahapan: normalisasi dan augmentasi citra (OpenCV, scikit-image), eksperimen pelatihan model di PyTorch, serta pencatatan metrik evaluasi.",
        "Status: masih dalam tahap proposal / work in progress. Dataset spesifik, metrik awal, dan tautan repository menyusul (TODO(owner))."
      ],
      stack: ["Python", "OpenCV", "PyTorch", "scikit-image"]
    }
  };
  if (modal) {
    document.querySelectorAll("[data-detail]").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = detailData[btn.getAttribute("data-detail")];
        if (!item) return;
        modalTag.textContent = item.tag;
        modalTitle.textContent = item.title;
        modalBody.textContent = "";
        item.paragraphs.forEach(text => {
          const p = document.createElement("p");
          p.textContent = text;
          modalBody.appendChild(p);
        });
        modalStack.textContent = "";
        item.stack.forEach(s => {
          const span = document.createElement("span");
          span.textContent = s;
          modalStack.appendChild(span);
        });
        modal.showModal();
      });
    });
    if (modalClose) modalClose.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
  }

  /* ---------- fan parallax ---------- */
  const art = document.getElementById("art");
  const fanWrap = document.getElementById("fanWrap");
  if (art && fanWrap && !reduce && window.matchMedia("(pointer: fine)").matches) {
    let raf = null;
    art.addEventListener("pointermove", e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = art.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        fanWrap.style.transform = "rotateY(" + (x * 16) + "deg) rotateX(" + (-y * 14) + "deg) translateZ(0)";
        raf = null;
      });
    });
    art.addEventListener("pointerleave", () => { fanWrap.style.transform = ""; });
  }

  /* ---------- pause hero-only animations when off-screen ---------- */
  const heroSection = document.getElementById("home");
  if (heroSection && "IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => {
      document.documentElement.classList.toggle("hero-off", !en.isIntersecting);
    }).observe(heroSection);
  }

  /* ---------- frost particles (30fps + pause when tab hidden) ---------- */
  const canvas = document.getElementById("snow");
  if (canvas && !reduce) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, parts = [], dpr = 1;
    let lastW = -1, lastH = -1;
    let rafId = 0, lastFrame = 0;
    const build = () => {
      const count = Math.min(55, Math.floor(w / 26));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.6 + 0.5) * dpr,
        vy: (Math.random() * 0.25 + 0.08) * dpr,
        vx: (Math.random() - 0.5) * 0.12 * dpr,
        a: Math.random() * 0.45 + 0.12,
        p: Math.random() * Math.PI * 2
      }));
    };
    const resize = () => {
      const nw = document.documentElement.clientWidth || innerWidth;
      const nh = window.innerHeight;
      dpr = 1; /* particles are decorative; render at CSS resolution to keep scroll compositing cheap */
      const cw = Math.floor(nw * dpr), ch = Math.floor(nh * dpr);
      if (cw === lastW && ch === lastH) return;
      lastW = cw; lastH = ch;
      w = canvas.width = cw;
      h = canvas.height = ch;
      canvas.style.width = nw + "px";
      canvas.style.height = nh + "px";
      build();
    };
    const draw = (t) => {
      if (document.hidden) { rafId = 0; return; }
      rafId = requestAnimationFrame(draw);
      if (!w || !h || (t - lastFrame) < 33) return;
      lastFrame = t;
      ctx.clearRect(0, 0, w, h);
      for (const s of parts) {
        s.p += 0.008;
        s.x += s.vx + Math.sin(s.p) * 0.12 * dpr;
        s.y += s.vy;
        if (s.y - s.r > h) { s.y = -s.r; s.x = Math.random() * w; }
        if (s.x < -10) s.x = w + 10; else if (s.x > w + 10) s.x = -10;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = (isFusion ? "rgba(255,190,190," : "rgba(200,240,255,") + s.a + ")";
        ctx.fill();
      }
    };
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      } else if (!rafId) {
        lastFrame = 0;
        rafId = requestAnimationFrame(draw);
      }
    });
    let rt = null;
    window.addEventListener("resize", () => {
      if (rt) clearTimeout(rt);
      rt = setTimeout(resize, 150);
    }, { passive: true });
    resize();
    rafId = requestAnimationFrame(draw);
  }

  /* ---------- year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
